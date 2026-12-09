const { Notice, Plugin, requestUrl } = require('obsidian');

const notePath = 'Gaming/ProjectZomboid/12-07-2026-ModListAdd.md';
const lookupUrl = 'https://api.steampowered.com/ISteamRemoteStorage/GetPublishedFileDetails/v1/';

function parseRow(line) {
  const cells = line.trim().split(/(?<!\\)\|/).slice(1, -1).map(cell => cell.trim());
  if (cells.length !== 7) return null;
  const link = cells[1].match(/https:\/\/steamcommunity\.com\/(?:sharedfiles|workshop)\/filedetails\/\?[^\s)>\]]+/i);
  if (!link) return null;
  const id = new URL(link[0]).searchParams.get('id');
  return /^\d+$/.test(id ?? '') ? { cells, id } : null;
}

function labels(description, pattern) {
  return [...new Set(Array.from(description.matchAll(pattern), match => match[1].trim()).filter(Boolean))].join(', ');
}

async function lookup(id) {
  const response = await requestUrl({
    url: lookupUrl,
    method: 'POST',
    contentType: 'application/x-www-form-urlencoded',
    body: new URLSearchParams({ itemcount: '1', 'publishedfileids[0]': id }).toString(),
  });
  const item = response.json?.response?.publishedfiledetails?.[0];
  if (item?.result !== 1 || Number(item.consumer_app_id) !== 108600 || !item.title) {
    throw new Error('Item público de Project Zomboid indisponível no Steam Workshop.');
  }

  const description = (item.description ?? '').replace(/\[\/?[a-z]+(?:=[^\]\r\n]*)?\]/gi, '');
  const builds = (item.tags ?? []).map(tag => tag.tag).filter(tag => /^(?:build\s*|b)\d+(?:\.\d+)*$/i.test(tag));
  return [
    item.title,
    '',
    id,
    labels(description, /^\s*Mod IDs?\s*:\s*([^\r\n]+)/gim),
    labels(description, /^\s*(?:Required Mods?|Dependencies|Dependências)\s*:\s*([^\r\n]+)/gim),
    labels(description, /^\s*Map (?:Folder|Name)s?\s*:\s*([^\r\n]+)/gim),
    builds.join(', '),
  ].map(value => value.replace(/[\r\n]+/g, ' ').replace(/\|/g, '\\|'));
}

module.exports = class extends Plugin {
  onload() {
    this.lookups = new Map();
    this.active = true;
    this.addCommand({
      id: 'refresh-workshop-table',
      name: 'Atualizar tabela do Steam Workshop',
      callback: async () => {
        if (this.running) return;
        const file = this.app.vault.getFileByPath(notePath);
        if (!file) return;
        this.running = true;
        try {
          await this.fill(file);
        } catch (error) {
          if (this.active) new Notice(`Tabela do Workshop: ${error.message}`);
        } finally {
          this.running = false;
        }
      },
    });
  }

  onunload() {
    this.active = false;
  }

  async fill(file) {
    const lines = (await this.app.vault.read(file)).split(/\r?\n/);
    const ids = new Set(lines.map(parseRow).filter(Boolean).filter(({ cells }) => (
      [0, 2, 3, 4, 5, 6].some(index => !cells[index])
    )).map(({ id }) => id));
    const results = new Map();
    for (const id of ids) {
      if (!this.lookups.has(id)) {
        try {
          this.lookups.set(id, await lookup(id));
        } catch (error) {
          if (this.active) new Notice(`Workshop ${id}: consulta interrompida. ${error.message}`);
          break;
        }
      }
      if (!this.active) return;
      results.set(id, this.lookups.get(id));
    }

    const update = content => content.replace(/[^\r\n]+/g, line => {
      const row = parseRow(line);
      const values = results.get(row?.id);
      if (!values) return line;
      const filled = row.cells.map((cell, index) => cell || values[index]);
      if (filled.every((cell, index) => cell === row.cells[index])) return line;
      return `| ${filled.join(' | ')} |`;
    });
    if (lines.some(line => update(line) !== line)) await this.app.vault.process(file, update);
  }
};

---
tags:
  - estágio
---
O que daria para preparar:
- Um projeto que eu realizei para contar durante a conversa.
- Um produto da HwIT para comentar.
- Perguntas para entender o estágio.

# Revisão rápida — projetos da uDEV

A **uDEV** é a empresa do grupo HwIT que desenvolve e fabrica dispositivos de **IoT industrial** para áreas como saneamento, agricultura de precisão e cidades inteligentes. O trabalho liga o equipamento instalado em campo ao sistema que recebe os dados e mostra medições e alertas para a equipe de operação. [Perfil da uDEV](https://br.linkedin.com/company/udev-hwit)

- **NIMBUS — monitoramento ambiental.** A Cirrus LAB informa que desenvolveu os sensores em parceria com a **uDEV e a HwIT**. O sistema tem três etapas: sensores medem em campo, um gateway agrega e transmite as leituras (o LINK-P1 pode usar satélite) e a plataforma na nuvem disponibiliza os dados em um painel e por API. É o melhor exemplo para ligar a conversa com redes e sistemas distribuídos. [Parceria no NIMBUS](https://www.cirrus-lab.com/) · [Arquitetura da plataforma](https://www.cirrus-lab.com/technology)
- **ECHO-R2 — medição do nível da água.** A uDEV apresenta o radar da **Cirrus LAB** como parte da sua solução de monitoramento. Instalado acima de um rio, canal ou reservatório, ele mede o nível sem tocar a água e envia as leituras por **NB-IoT**, uma rede celular voltada a dispositivos conectados. Na plataforma, a equipe pode consultar o histórico e configurar alertas por limite de nível. [Solução da uDEV](https://br.linkedin.com/company/udev-hwit) · [Catálogo da Cirrus LAB](https://www.cirrus-lab.com/products)
- **NBS400 — gateway industrial da uDEV.** É um equipamento que faz a ponte entre dispositivos no campo e os sistemas que recebem os dados. A uDEV lista suporte a **TLS 1.3** para proteger a comunicação. Esse projeto rende uma pergunta sobre a divisão do trabalho entre firmware do gateway, testes de conectividade e integração com o software que recebe os dados. [Portfólio da uDEV](https://br.linkedin.com/company/udev-hwit)

**Se eu só revisar uma coisa, revisar o NIMBUS.** Pergunta para o Bruno: “Vi que a uDEV participou do desenvolvimento dos sensores do NIMBUS. No dia a dia, o seu time trabalha mais no firmware dos dispositivos, na comunicação com o gateway ou no software que recebe os dados? Em que parte um estagiário começaria?”

# HwIT (Hardware Innovation Technologies):

A **HwIT** é um grupo brasileiro de engenharia fundado em **Campinas em 2023**. Reúne três unidades de negócio que podem trabalhar no mesmo produto: **P&D em Fotônica**, **ASIC Design** e **Engenharia de Produto**. Em 2024, a aquisição da **uDEV** ampliou a atuação em eletrônica, firmware, software, sistemas industriais e IoT. [História e unidades da HwIT](https://hwit.com.br/empresa/)

Parte da experiência divulgada pelo grupo vem do trabalho da equipe antes de 2023, em organizações como CPQD, BrPhotonics, IPG Photonics e Lumentum. O grupo lista laboratório de P&D e sala limpa em **Campinas**, montagem de placas em **Paulínia** e desenvolvimento de ASICs e fotônica em **Campina Grande**. [Trajetória e instalações](https://hwit.com.br/empresa/)

## Empresas do Grupo HwIT

**Grupo HwIT** é o nome usado para apresentar as empresas e suas competências em conjunto. A **HwIT Participações S.A.**, constituída em 2025, tem como atividade cadastrada a de holding. Já a **HIT Tecnologia Ltda.**, também identificada como HwIT em um documento do INPE, atua no desenvolvimento e na fabricação de produtos eletrônicos em Paulínia. [Cadastro da HwIT Participações](https://empresas.serasaexperian.com.br/consulta-gratis/HWIT-PARTICIPACOES-SA-61087035000102) · [Memorando com o INPE](https://www.gov.br/inpe/pt-br/area-conhecimento/relacoes-institucionais/repositorio-de-arquivos/PDI_HwIT_ass.pdf)

O site do grupo reúne as cinco empresas e marcas abaixo. As três unidades de negócio descritas nas próximas seções agrupam o trabalho técnico do grupo. [Ecossistema Grupo HwIT](https://hwit.com.br/)

| Empresa ou marca | Especialidade e exemplo |
| --- | --- |
| **uDEV Soluções Tecnológicas** | Desenvolve e fabrica dispositivos de IoT industrial, com atuação em eletrônica, firmware e integração de sistemas. O **NBS400** é um gateway industrial do seu portfólio. A uDEV também participou do desenvolvimento de sensores da plataforma NIMBUS. [uDEV](https://br.linkedin.com/company/udev-hwit) · [NIMBUS](https://www.cirrus-lab.com/) |
| **Cirrus LAB** | Desenvolve a plataforma **NIMBUS** de monitoramento ambiental. Reúne sensores, gateways e uma plataforma de dados para aplicações como monitoramento de rios, drenagem e agricultura. O **ECHO-R2** mede o nível da água por radar. [Catálogo Cirrus LAB](https://www.cirrus-lab.com/products) · [Arquitetura do NIMBUS](https://www.cirrus-lab.com/technology) |
| **BrPhotonics** | Desenvolve fotônica para telecomunicações e data centers. O trabalho inclui componentes ópticos integrados que manipulam luz para transmitir ou receber dados em alta velocidade. A trajetória do grupo associa a BrPhotonics ao desenvolvimento em fotônica de silício. [VIRTUS/UFCG](https://www.virtus.ufcg.edu.br/brphotonics-se-torna-empresa-associada-no-virtus-cc/) · [Trajetória da HwIT](https://hwit.com.br/empresa/) |
| **IDEA Sistemas Eletrônicos** | Projeta **ASICs** e eletrônica de alta complexidade para telecomunicações e processamento de sinais. O **Orion de 100 Gb/s em 28 nm** aparece no histórico conjunto da IDEA e da BrPhotonics e ajuda a entender a aplicação dos chips em enlaces de fibra. [VIRTUS/UFCG](https://www.virtus.ufcg.edu.br/idea-se-torna-empresa-associada-no-virtus-cc/) · [Trajetória da HwIT](https://hwit.com.br/empresa/) |
| **Pi Tecnologia (PITEC)** | Desenvolve e fabrica detectores de raios X. A família **PIMEGA** nasceu de um trabalho com o **CNPEM** e o **Instituto Eldorado** para as estações experimentais do Sirius. O **PIMEGA 450D** foi desenvolvido em parceria com o grupo de detectores do LNLS para a linha Paineira. [PITEC](https://www.pitec.co/about/) · [Relatório do CNPEM](https://cnpem.br/wp-content/uploads/2022/12/Relatorio-Anual-2020-CNPEM.pdf#page=78) · [LNLS/Sirius](https://lnls.cnpem.br/atualizacoes-do-sirius/montagem-da-linha-de-luz-paineira/) |

O **Instituto Hardware BR (HBR)** aparece como parceiro de P&D do grupo. É um instituto privado de ciência e tecnologia, sem fins econômicos, que também atua em formação técnica. [Parceria com a HwIT](https://hwit.com.br/empresa/) · [Perfil do HBR](https://hbr.vagas.solides.com.br/)

**Pergunta para o Bruno:** “O estágio ficaria ligado à equipe da uDEV ou a uma equipe que atende projetos de várias empresas do grupo? Você tem algum exemplo de como a uDEV e a Cirrus LAB dividem o trabalho em um projeto como o NIMBUS?”

## P&D em Fotônica

A área projeta componentes e módulos que **geram, modulam, amplificam ou detectam luz** para transmitir dados por fibra óptica. Em fotônica integrada em silício, componentes ópticos são construídos em um chip. Depois, é preciso alinhar o chip com a fibra, integrar a eletrônica de controle e medir o desempenho do conjunto. As aplicações incluem redes de telecomunicações e conexões de alta velocidade entre data centers. [P&D em Fotônica](https://hwit.com.br/fotonica/)

- **nITLA Dual** — laser sintonizável da experiência anterior da equipe. Ajustar o comprimento de onda do laser permite selecionar o canal óptico em que o módulo transmite. [Portfólio fotônico](https://hwit.com.br/produtos/)
- **CFP2-DCO BiDi** — módulo óptico bidirecional de 100/200 Gb/s da experiência anterior da equipe. Integra um chip fotônico, um laser sintonizável, processamento digital de sinais e um amplificador óptico no mesmo módulo. É um exemplo de como fotônica, eletrônica e integração de produto se encontram. [Portfólio fotônico](https://hwit.com.br/produtos/)

## ASIC Design

Um **ASIC** é um circuito integrado projetado para uma aplicação específica. A equipe descreve a lógica digital do chip em **RTL** (como os dados circulam e são processados a cada ciclo), verifica o comportamento por simulação e transforma o projeto em um layout físico. O **tapeout** é o envio do layout final para fabricação. Após receber o silício, a equipe pode testar o chip físico e comparar seu comportamento com o previsto. [ASIC Design](https://hwit.com.br/asic/)

- **Orion de 100 Gb/s em 28 nm** e **DSPs de 400 Gb/s em 7 nm e 6 nm FinFET** — exemplos do histórico da equipe em chips para comunicação óptica coerente. Nessa aplicação, o processamento digital ajuda a compensar distorções introduzidas no caminho pela fibra e a recuperar os dados recebidos. [Trajetória técnica](https://hwit.com.br/empresa/) · [ASIC Design](https://hwit.com.br/asic/)

## Engenharia de Produto

A área leva o produto **do conceito e protótipo até a qualificação e fabricação**. Essas etapas envolvem quatro frentes que avançam em paralelo. [Engenharia de Produto](https://hwit.com.br/engenharia-produto/)

| Frente | O que faz na prática |
| --- | --- |
| Eletrônica e RF | Projeta placas de circuito impresso, verifica a integridade de sinais de alta velocidade e desenvolve lógica em FPGA quando o produto precisa de processamento dedicado. |
| Mecânica e térmica | Projeta carcaças e montagens, simula dissipação de calor e trata de requisitos como vedação, vácuo e resfriamento líquido. |
| Firmware e software | Programa microcontroladores e processadores embarcados, integra interfaces e mantém o controle do equipamento. A HwIT cita FreeRTOS, Zephyr e Linux embarcado com Yocto ou Buildroot. Um caso publicado é o controle de temperatura e comprimento de onda de um laser. |
| Testes e qualificação | Automatiza medições e testes de regressão e avalia como o equipamento se comporta sob temperatura, umidade ou vibração antes de liberar a fabricação. |

Na fabricação, a linha **SMT** de Paulínia monta componentes diretamente na superfície das placas e usa inspeção óptica automatizada para verificar a montagem. [Engenharia de Produto](https://hwit.com.br/engenharia-produto/)

### Produtos para conhecer antes da conversa

- **PIMEGA 540D** — detector de raios X para experimentos em síncrotrons. Combina sensores de contagem de fótons, refrigeração a água e operação em vácuo. O software de controle e aquisição é parte do equipamento. [Família PIMEGA](https://hwit.com.br/produtos/)
- **NIMBUS (Cirrus Lab)** — telemetria ambiental por satélite para locais sem cobertura celular. Mede variáveis como temperatura, umidade, pressão e CO₂. É um gancho para perguntar como o time lida com coleta, armazenamento e reenvio quando a conexão fica indisponível. [NIMBUS no portfólio da HwIT](https://hwit.com.br/produtos/)
- **LWS300 / NBS300** — plataforma de sensores IoT para indústria e agro com conectividade celular e LoRa. Mostra um tipo de produto que precisa integrar leitura de sensores e transmissão de dados em campo. [Plataformas IoT](https://hwit.com.br/produtos/)
- **DBD / ONBOARD** — validador embarcado de transporte público com cartão por aproximação, QR Code, GPS, conexão LTE e atualização remota de software. É um exemplo de integração entre o equipamento, os sistemas de bilhetagem e a operação da frota. [Mobilidade urbana](https://hwit.com.br/produtos/)

# Com quem vou falar:
**Bruno Caponi**, ele é **Software Team Lead**. 

# Perguntas para fazer:
1. **“Em qual equipe e projeto eu entraria? Você consegue me dar um exemplo de tarefa que eu faria no primeiro mês?”**
2. **“Onde o estagiário costuma atuar mais: firmware, testes, integração com dispositivos ou software que recebe e processa os dados?”**
3. **“Quem acompanharia meu trabalho no dia a dia? Como vocês costumam fazer revisão de código e dar feedback?”**
4. **“Quais são os próximos passos e o que seria mais útil eu revisar ou mostrar numa próxima conversa?”**


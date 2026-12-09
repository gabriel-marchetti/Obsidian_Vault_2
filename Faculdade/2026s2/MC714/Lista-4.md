**Pergunta**: No X Window System, o termo servidor designa o software que executa na m ́aquina do usu ́ario
e controla a tela, o teclado e o mouse, enquanto a aplica ̧c ̃ao remota atua como cliente. Explique
essa invers ̃ao de pap ́eis e por que o protocolo X, concebido para redes locais, tem o desempenho
degradado em redes de longa distˆancia. Compare a abordagem de enviar comandos gr ́aficos de
alto n ́ıvel (como no X) com a de transmitir o conte ́udo da tela como imagens comprimidas (como
em VNC ou em protocolos modernos de thin client) e com a de executar a interface no navegador
via HTML/JavaScript. Em que cen ́arios cada abordagem  ́e prefer ́ıvel, e como cada uma afeta a
transparência de acesso, o consumo de banda e a capacidade de resposta da interface `as a ̧c ̃oes do
usu ́ario?

Resposta: A inversão de papéis dentro do X Window System se deve ao fato de haver outra interpretação para o que é um servidor e um cliente do que usualmente é feita. No caso, devemos interpretar como servidor aquele que oferece um serviço e atende requisições, enquanto o cliente é aquele que abre requisições que devem ser atendidas. Dessa forma, dentro do X Window System devemos entender que a máquina local é quem atende as requisições de renderização da tela, enquanto a máquina remota executa abre as requisições. 
O X protocol possui desempenho degradado em WANs devido à sua finalidade de utilização. Aplicações de sistema de janelas geralmente devem ser responsivas às interações do usuário, de forma que a aplicação dentro de uma WAN irá possuir a latência intrinseca de RTT, dessa forma as interações do usuário serão tão fluídas quanto a latência da rede entre o cliente e servidor.
Transmitir comandos de gráficos de alto nível pode parecer extremamente eficiente quando consideramos que existem computadores extremamente eficientes em datacenters e aplicações como gaming poderiam ser feitas através de computadores com pouco desempenho através de diretivas já processadas pelo servidor. Contudo, tal abordagem possui uma latência RTT que pode prejudicar aplicações como essas, pois adicionam um atraso na resposta da interface. No entanto, comparada com VNC possui menor sobrecarga da rede, pois comandos de diretivas gráficas são representadas em poucos dados. A transparência de acesso nesse caso é limitada à disponibilidade do serviço, pois em caso de dano da rede o usuário não consegue acessar o serviço.
Veja que o VNC também possui esse atraso, contudo elimina a latência de processamento dentro da máquina local, pois uma máquina remota pode possuir mecanismos para reduzir o processamento de imagens e otimizações devidas. Mas, ainda permanece com o RTT para receber o vídeo. Como o vídeo é uma estrutura que apresenta mais dados, então o tráfego da rede tende a ser maior. Com relação à capacidade de resposta da interface e transparência de acesso são iguais ao caso anterior.
No caso do HTML/Javascript em aplicações web, os códigos e diretivas de montagem dos sites são baixados, de forma que a execução da construção de um site é feita localmente (no caso mais usual). Nesse sentido há um ganho de capacidade de resposta da interface, pois as interações são executadas localmente, assim como há menor consumo de banda pois textos representativos de HTML e Javascript são leves comparados a vídeos ou imagens e a transparência de acesso é grande, uma vez que navegadores possuem mecanismos de caching para garantir uma alta responsividade.

**Pergunta**: Servi ̧cos de cloud gaming e de desktop remoto levam o conceito de VDE ao extremo: a aplica ̧c ̃ao
executa inteiramente no datacenter e o cliente apenas decodifica e exibe um fluxo de v ́ıdeo, enviando
de volta as entradas do usu ́ario. Compare esse modelo com o de uma aplica ̧c ̃ao web que baixa c ́odigo
JavaScript e renderiza o conte ́udo localmente. Discuta o trade-off entre latˆencia de intera ̧c ̃ao
(tempo de ida e volta), consumo de banda, eficiˆencia energ ́etica do dispositivo cliente e custo
de infraestrutura para o provedor, e proponha m ́etricas (al ́em da vaz ̃ao) para avaliar a qualidade
percebida pelo usu ́ario em cada modelo. Em que medida a heterogeneidade dos clientes (dispositivos
m ́oveis, redes inst ́aveis) deveria influenciar a escolha entre os dois modelos?

Resposta: O modelo de cloud gaming e desktop remoto podem ser comparados com uma aplicação web de modo que o primeiro tende a possuir uma maior latência de interação, pois as entradas do usuário devem trafegar pela rede e o vídeo comprimido deve ser retornado pela mesmo, de forma que esse atraso tende a ser ordens de grandeza maior que uma execução local. Apresenta maior consumo de banda, pois há um fluxo constante de dados de vídeo (geralmente mais volumosos em questão de bytes do que dados de texto e código como no caso web). Assim como apresenta maior eficiência energética para o dispositivo cliente, pois esse deve executar uma rotina de decoficação, enquanto que dentro de custo de infraestrutura essa abordagem exige um alto investimento e boa capacidade dentro da rede. Em contrapartida, no caso web há uma manor latência de interação, pois estão sendo executadas localmente. Há menor consumo de banda, maior consumo energético e um custo de infraestrutura menor.

Além de métricas de vazão podemos utilizar métricas como perda de pacotes, tempo de resposta e tráfego de rede. Em questão da heterogeneidade, veja que se os usuários tiverem maior homogeneidade então aplicações da forma web tendem a ser mais vantajosas, pois a equipe de desenvolvimento deverá se preocupar com menos casos de teste e portabilidade. Enquanto, um sistema de cloud gaming terá vantagem em sistemas altamente heterogeneo, pois deverá desenvolver a camada de decodificação.

**Pergunta**: Navegadores modernos como o Chrome adotam uma arquitetura multiprocesso, na qual abas e
sites distintos s ̃ao executados em processos diferentes, e cada processo de renderiza ̧c ̃ao combina
v ́arias threads (principal, compositora, de rasteriza ̧c ̃ao e workers). Explique as raz ̃oes dessa es-
colha (isolamento de falhas, seguran ̧ca, desempenho) e o custo associado (consumo de mem ́oria,
comunica ̧c ̃ao entre processos). Descreva ainda como o modelo de execu ̧c ̃ao de JavaScript (thread
 ́unica com la ̧co de eventos, compila ̧c ̃ao just-in-time e Web Workers) interage com essa arquitetura
e com a necessidade de manter a p ́agina responsiva durante opera ̧c ̃oes de rede de alta latˆencia.

Resposta: A razão dessa escolha primeiramente ocorre no nível de isolamento de falhas, um navegador possui a funcionalidade de abrir diversas abas e sites distintos, dessa forma se todas as páginas fossem executadas unicamente em um processo então uma falha isoladamente em uma das abas ocasionaria na falha de todas as abas como um todo, dessa forma segmentar cada aba em seu processo e suas threads possibilita isolar as falhas. Além disso, em questão de segurança há o isolamento entre processos, nesse sentido o browser atua quase como um SO garantindo que a memória seja alocada a cada um dos processos ocorrendo o isolamento de memória, dessa forma diferentes abas não irão possuir acesso ao conteúdo de outras abas simplesmente pelo acesso mais usual. Ainda mais, temos que há um ganho de desempenho claro quando conseguimos executar as páginas de forma paralela. O custo associado é uma maior consumo de memória, pois cada processo possui seu isolamento, então questões redudantes entre duas abas podem ser replicadas, assim como a comunicação entre processos é feita através de uma região compartilhada de memória.

O modelo de execução do Javascript ocorre através de um event-loop a Thread principal que orquestra a execução do Browser, contudo conforme instruções são lidas podem haver trechos em que o event-loop executa uma parte de maior demanda podendo causar crashes e atrasos dentro da interface do browser como um todo, contudo isso não é usual, pois invocações que se encaixam nessa categoria geralmente executam promises e chamadas assíncronas para conseguir dar procedência no event-loop, isso também é aliado à criação de web workers que consegue segmentar uma aplicações web em novas threads, veja que isso é especialmente importantes em zonas que exigem capacidade de processamento ou de latência, uma vez que possibilita que o browser ainda se mantenha responsivo. Por fim, a compilação just-in-time é feita dentro de aplicações web pois o fluxo de compilação não funciona com o fluxo web como um todo, a engine de javascript pode identificar trechos que são executados constantemente e compilar trechos específicos, contudo a maioria dos sites são acessados poucas vezes, de forma que o modelo JIT se adequa melhor.

**Pergunta**: O software cliente também é responsável por mascarar a localização e a replicação dos servidores. Explique como stubs de cliente, proxies e caches locais contribuem para as transparências de localização, de migração e de replicação. Considere um cliente móvel que troca de rede (por exemplo, de Wi-Fi para a rede celular) durante uma sessão com um serviço replicado: como o middleware do
cliente pode ocultar a mudan ̧ca de endere ̧co ou de r ́eplica? Quais garantias de consistˆencia podem
ser violadas por caches e r ́eplicas desatualizadas, e por que alcan ̧car transparˆencia completa  ́e, em
geral, impratic ́avel ou indesej ́avel?

Resposta: transparência de localização e replicação podem ser atingidos através de um mecanismo dentro do middleware para lidar com essas situações, dessa forma a máquina local deve executar os mecanismos implementados pelo middleware para minimizar essas percepções. Dessa forma, client stubs são utilizados para criar chamadas remotas de funções (RPC - Remote procedura calls) de forma que elas devem ser empacotadas e direcionadas a um servidor, veja que esse mecanismo mascara a localização por conta da chamada ser executada localmente e então transferida para um servidor que poderá executar essa chamada, veja que isso não é restrito a um servidor e pode ser executada em réplicas. Além disso, mecanismos de proxy cria um intermediário entre cliente e servidor remoto de modo que caches dentro desses sistemas podem armazenas respostas já requisitadas, de forma que podem usar respostas de diversos servidores e, portanto, possui transparência tanto em localização como em replicação, pois o proxy pode redirecionar uma requisição. Sobre caches locais eles podem ser consultados sem consultar um servidor, de fomra que isso melhora o desempenho e reduz a utilização do servidor.

Garantias de consistência podem ser violadas em métodos de cache e réplicas desatualizadas, pois justamente criam estados inconsistentes dentro do sistema. Um cliente pode abrir a requisição de uma operação que pode não alcançar um servidor, como essa operação pode ser executada localmente, então há uma inconsistência entre os dados do servidor e do cliente. Alcançar a transparência completa é inviável para aplicações modernas, pois existem diversos problemas dentro de sistemas como latência, perda de pacotes e danos de infraestrutura, de forma que coordenar grandes sistemas fica impraticável pela quantidade de problemas que devem ser superados. Contudo, pode ser indesejável alcançar a transparência completa, pois a confiança de serviços pode ser dependente do cumprimento de certas requisições. No exemplo de uma aplicação bancário, é preferível que o sistema aguarde uma confirmação de uma transação do que já descontar do saldo de uma conta, isso é principalmente aplicado em sistemas zero-trust.

Uma alteração da rede de um cliente móvel provoca uma alteração de IP, de forma que a conexão previamente estabelecida é interrompida. Ocasionando o efeito de que o cliente deverá utilizar uma réplica de uma nova conexão ou de serviço. O middleware pode oferecer transparência através da detecção automática da quebra de conexão e reestabelecimento da conexão, podendo optar ou não por selecionar uma réplica do serviço utilizando um identificador de sessão para retornar o estado da aplicação e retornar com operações pendentes

# Servidores sistemas distribuídos:
Servidor Iterativo: Atende uma requisição por vez.
Servidor Concorrente: Atende diversas requisições por vez.

Endpoint: Ocorre em uma conexão TCP/IP na qual um ponto de comunicação pelo qual um processo oferece ou acessa um serviço.
Problema: Como um cliente descobre qual endpoint deve acessar? 
- Portas conhecidas, como porta 80 para HTTP e 443 para HTTPS.
- Portas dinâmicas, o servidor escolhe dinamicamente uma porta para um determinado serviço.
- Superservers, um server escuta múltiplos endpoints que são ativados conforme necessidade.

Outra arquitetura ocorre através de Daemons, em que ele atua como uma consulta prévia para acesso.

## Servidores Stateful e Stateless:
Necessidade de manter informações sobre um cliente específico. 

**Servidor Stateful**: Mantém informações sobre contextos anteriores. O servidor precisa armazenar os estados.
**Servidor Stateless**: Não depende do estado salvo localmente entre requisições. A requisição utiliza as informações necessárias para realizar o processamento. Além disso, essas requisições podem ser salvas em armazenamento externo.

Uma arquitetura de servidores stateless é mais fácil de substituição.
Mecanismos para lidar com a falta de armazenamento local:
**Cookies**: Parte do estado ou identificador de sessão podem ser armazenados no navegador e transmitidos nas requisições subsequentes.
**Armazenamento Externo**: O estado da sessão pode ser armazenado dentro de um banco de dados ou armazenamento distribuído sendo acessível por diferentes instâncias. 

## Cluster de Servidores:
Um cluster é um conjunto de máquinas conectadas por uma rede, geralmente é feita de forma local e possui alta banda de transferência de dados assim como baixa latência. Sua finalidade é oferecer uma quantidade de servidores grandes de forma que eles são percebidos como um grande servidor.

**Arquitetura em três camadas**: A primeira camada é o comutador lógico que oferece serviços como balanceamento de carga, encaminhamento de requisições e seleção de serviços. A segunda camada é o processamento lógico do sistema, processam requisições. Por fim, a terceira camada é composta pelo banco de dados e armazenamento persistente.

Essa arquitetura permite identificar espécies de gargalos distintos. 
Comutador de camada 4 - Ele é menos categórico no encaminhamento de uma requisição utilizando informações da camada de transporte como IP, porta e protocolo de transporte.
Comutador de camada 7 - É um encaminhamento mais detalhado que utiliza dos URLs, métodos HTTP, cabeçalhos e cookies para decidir o encaminhamento.

Veja que o comutador pode possuir mecanismos como Sticky Sessions e TCP Handoff.

**Pergunta**: Servidores podem ser classificados como stateless (sem estado de cliente, como um servidor web
simples) ou stateful (mantendo o estado de sess ̃ao, como em transa ̧c ̃oes banc ́arias). Em sistemas
distribu ́ıdos modernos que exigem alta disponibilidade e escalabilidade horizontal (escalonamento
out), por que a arquitetura stateless  ́e geralmente prefer ́ıvel, e quais mecanismos podem ser usados
para contornar a ausência de estado do cliente (como a transferência de estado em cookies ou a
persistência de estado fora do servidor de processamento)?

Resposta: Utilizar uma arquitetura stateless é geralmente preferível para sistemas modernos que almejam alta disponibilidade e escalabilidade horizontal por conta de duas principais razões: A diminuição da carga do servidor e delegação de responsabilidades. Pense, em contraposição, que um servidor stateful deve armazenar os estados das sessões de seus clientes, de forma que isso introduzirá uma carga maior de processamento e armazenamento para todos os clientes e suas sessões. Sendo assim, arquiteturas stateless possuem o benefício de não terem essa responsabilidade, de forma que o armazenamento de sessões deve ser feita externamente ao servidor. Portanto, o foco do servidor tende a ser o processamento das requisições. Mecanismos utilizados para superar as questões de uma arquitetura stateful são os mecanismos de cookies, através de armazenamento de sessões localmente ou identificadores de sessões que são armazenados em bancos intermediários, ou através da utilização de um banco de dados por parte da aplicações que armazena estados das aplicações, como um banco de dados Redis.

**Pergunta**: Em um cluster de servidores organizado em trˆes camadas, um switch frontal distribui as requisi ̧c ̃oes
dos clientes entre os servidores da camada de aplica ̧c ̃ao. Compare o despacho no n ́ıvel de transporte
(switch de camada 4, com ou sem TCP handoff ) com o despacho no n ́ıvel de aplica ̧c ̃ao (camada 7,
que inspeciona o conte ́udo da requisi ̧c ̃ao). Discuta os impactos em desempenho, na possibilidade
de roteamento baseado em conte ́udo, na afinidade de sess ̃ao para servi ̧cos stateful e no risco de o
pr ́oprio despachante se tornar um gargalo ou ponto  ́unico de falha. Por que o fato de a resposta n ̃ao
precisar passar pelo despachante  ́e t ̃ao relevante para a escalabilidade, dado o padr ̃ao assim ́etrico
(requisi ̧c ̃oes pequenas e respostas grandes) t ́ıpico de aplica ̧c ̃oes web?

Resposta: 
## 1)
**Pergunta**: 
Sobre estilos arquiteturais
A. O que é um estilo arquitetural no contexto de arquiteturas de software.
B. Descreva os principais estilos arquiteturais usados em sistemas distribuídos e suas aplicações.

**Resposta**:
Um sistema arquitetural é um modelo conceitual que descreve a organização estrutural de um software em alto nível. Deve definir as suas Componentes, Conectores e Restrições.

Os principais estilos arquiteturais são:
A. Arquitetura em Camadas: Os componentes são organizados de maneira hierárquica, de modo que uma camada oferece serviços para suas camadas subjacentes.

B. Arquitetura baseada em Objetos: Componentes são expostos dentro de um sistema, de modo que sua aplicação é feita através de uma interface bem definida.

C. Arquitetura Pub-Sub: Essa é uma arquitetura guiada por eventos, de modo que existiram produtores e consumidores, geralmente é acompanhada de um estilo de *brocker* que administra os eventos dos produtores para seus respectivos consumidores.

D. Arquitetura de Microsserviços: Arquitetura que tem como base gerar elementos pequenos com responsabilidade bem definida. Cada serviço pode atuar de modo isolado, sem depender de outros serviços diretamente para cumprir sua tarefa. 

E. Arquitetura P2P: Arquitetura descentralizada baseada na não distinção entre cliente e servidor.

## 2)
**Resposta**: 
Vamos começar falando sobre encapsulamento, veja que a organização em camadas como apresentada na Figura 1a. apresenta em qual nível você deseja envolver uma funcionalidade, podemos pensar que a camada de "Data Level" é responsável por responder uma "Query", portanto, oculta questões de armazenamento de dados, enquanto a camada de processamento já oculta a lógica do processamento de um descriptor, assim como o ranqueamento e a geração do HTML. Veja que isso é diferente de uma arquitetura baseada em objetos, pois esses expõe interfaces bem definidas e são invocadas através de métodos remotos, portanto, basta entender quais são as entradas e retorno para conseguir utilizá-las. De forma que, os estados internos não são expostos para as outras camadas. Já uma arquitetura RESTful não expõe os estados e dados internos, de forma que se comunica através de URLs.

Sobre Flexibilidade, podemos dizer que qualquer das arquiteturas apresenta flexibilidade, de forma que uma arquitetura em camadas oferece flexibilidade na definição das componentes que compõem uma camada, isto é, você pode facilmente alternar um algoritmo de ranqueamento, desde que ele ofereça o serviço para a camada de Data Level bem definida e gere um retorno para o HTML generator. Assim como, dentro da organização de objetos há uma flexibilidade quanto a definição de novos objetos, isto é, você pode expandir objetos já definidos aumentando sua interface oferecida. Já uma arquitetura RESTful é bem flexível, pois só deve retornar resultados através das URLs.

Já o tratamento de detalhes de comunicação na arquitetura em camadas temos que a comunicação é feita entre camadas adjacentes, no exemplo temos que é um erro de design invocar métodos do "Data Level" diretamente do "User-Interface Level". Enquanto, a arquitetura baseada em Objetos utilizada de invocações de métodos remotos a fim de gerar os resultados, veja que nesse sentido as interfaces devem estar bem definidas para que atendam as requisições. Por fim, arquiteturas RESTful geralmente utilizam dos métodos oferecidos pelo HTTP como GET, POST e etc...

## 3)
**Resposta**:
Vamos começar discutindo a diferentes entre clientes pesados e clientes leves, veja que o nome é descritivo o suficiente para entendermos que isso se refere à quantidade de responsabilidade computacional deve ser feita a nível do cliente. Dessa forma, é claro que um cliente que encaminhe mais dados para o servidor irá adicionar maior "overhead" na comunicação, pois o servidor também deverá validar esses resultados. Portanto, idealmente queremos deixar a responsabilidade para os servidores, uma vez que eles são unidades computacionais mais confiáveis. Contudo há um claro malefício dessa abordagem, isso adicionaria sobrecarga no servidor.
Dessa forma, vamos utilizar o exemplo de um formulário para além de discutir uma solução vantajosa para desempenho e escalabilidade, assim como exemplificar a latência de comunicação. Suponha que um formulário possua informações como CEP, País, Endereço e etc... Veja que é necessário utilizar uma rotina de validação. Caso isso seja feito no servidor, se N clientes forem fazer um registro, então N validações teriam que ser feitas pelo servidor, quanto N é arbitrariamente grande veja que uma requisição de um cliente X pode ser demorada. Em contraposição, se tivermos uma rotina de validação local, então os clientes tem a resposta imediata dos seus "inputs". Veja que nesse caso é uma situação vantajosa passar essas validações para o cliente, afinal são validações simples e pouco problemáticas. Agora supondo uma situação em que duas pessoas irão trocar um item virtual (como uma carta de um jogo online com valor monetário) veja que jogar essa responsabilidade para o cliente pode ser um risco, pois como ele possui controle sobre a máquina, então pode haver deturpação da lógica utilizada. 

## 4)
**Resposta**:
A. A arquitetura em camadas se trata de um estilo arquitetural que consiste em definir camadas para solucionar um problema. As camadas tentam encapsular certas tarefas e sobretudo devem oferecer serviços para as camadas adjacentes a fim de solucionar um problema, um ótimo exemplo de arquitetura em camadas são sistemas operacionais, uma vez que um usuário não interage diretamente com os componentes do computador, mas sim interage através de chamadas de sistema para atender objetivos bem definidos, como alocação de recursos ou até escalonamento de processos. 
A comunicação de uma arquitetura em camadas deve ser feita em camadas adjacentes, isto é, se temos as camadas X > Y > Z, então X não deve invocar serviços oferecidos por Z e vice-versa.
B. A principal desvantagem de arquiteturas em camadas é que elas são restritas quanto a design. Veja que alterações lógicas da estrutura em camadas pode envolver um processo de re-estrutura significativo. Em suma, vamos supor que uma aplicação Web utiliza um estilo arquitetural de Frontend, Backend e Banco-de-Dados. Note que algumas aplicações podem querer comunicar diretamente entre Frontend e Banco-de-Dados, vamos supor uma requisição de alto volume de dados, veja que isso é inviável dentro da estrutura em camadas, de forma que o backend quem deve fazer requisições do banco de dados.

**Efeito sumidouro** e **Modificações em Cascata**.

## 5)
**Resposta**:
Os principais benefícios de uma arquitetura Pub-Sub estão relacionadas a como elas conseguem resolver o problema de modo a reduzir a quantidade de canais de comunicação. Pensando na estrutura de Publisher, Brocker e Subscriber e em um sistema de mensageria podemos pensar que se não houvesse a adesão de uma arquitetura pub-sub, então se existem N nós presentes haveria na ordem de $N^2$ canais de comunicação. Contudo, nós que são publicadores de informações não querem acessar nós que são publicadores. Veja que essa distinção já adiciona uma delegação de responsabilidade, note que um computador pode ser tanto publisher quanto subscriber, contudo entender que esses dois canais podem ser divididos é uma maneira de resolver o problema de forma prática. Sendo assim, agora na arquitetura de pub-sub o Publisher deve possuir apenas a comunicação com um Brocker, enquanto os Subscibers também devem possuir comunicação com um Brocker. Veja que isso reduz drasticamente a quantidade de canais que devem ser utilizados.
Também há três níveis de desacoplamento, sendo eles espacial no sentido de que publishers e subscribers não precisam saber de suas identidades. Além disso, desacoplamento espacial no sentido de que ambos não precisam estar simultaneamente conectados para conseguir realizar a comunicação. 


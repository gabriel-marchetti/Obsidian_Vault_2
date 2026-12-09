---
tags:
  - lista
---
# Introdução: 

## 1)
**Pergunta**: Explique cada um dos componentes de hardware e de software em um sistema distribuído.
**Resposta**: Vamos começar listando e explicando os componentes presentes dentro da parte de hardware de um sistema distribuído. Eles são a memória que cada computador possui, capacidade de processamento, assim como uma rede que conecte esses diferentes computadores, veja que a memória e o processamento são características presentes em sistemas computacionais, então é esperado que um sistema distribuído também apresente essas questões, já a rede possui a utilidade de tornar essas entidades inicialmente independentes em um sistema distribuído.
Para os componentes de software podemos listar a própria lógica do sistema distribuído, que irá guiar como cada entidade deve se comportar dentro desse sistema. Assim como o Sistema Operacional, que deve orquestrar as ferramentas dos computadores, assim como o Middleware que deve atuar como ferramenta para organizar como os computadores devem se comunicar, assim como oferece transparência para a heterogeneidade desses sistemas. Por fim, podemos citar os protocolos de rede que atuam dentro do sistema para oferecer um sistema de troca de mensagens.

## 2)
**Pergunta**: Quais são os principais desafios relacionados a confiabilidade em sistemas distribuídos, e como eles podem ser mitigados?
**Resposta**: 
Os principais problemas relacionadas à confiabilidade em sistemas distribuídos são: integridade, disponibilidade e tolerância à falhas.
Integridade: Um sistema distribuído possui, usualmente, diversos computadores com memória e processamento distribuídos, de forma que podem haver problemas como condições de corrida, por exemplo, na modificação de um valor de dado armazenado em um dos computadores. Assim como, alterações locais devem ser vistas pelo sistema para não gerar incongruências, uma pessoa não deve receber informações distintas dependendo do servidor. Esse desafio pode ser superado através de mecanismos replicação e sincronização, além de controle de concorrência (como mutex).
Disponibilidade: Um sistema distribuído deve estar sempre visível para seus usuários. Nesse sentido dizemos que ele está sempre disponível (idealmente) de forma que se fosse um sistema centralizado manutenções atrapalhariam que ele esteja sempre disponível. Uma maneira de superar esse desafio seria através da replicação de sistemas, além de oferecer políticas como atribuição de servidores para clientes através de um método de ranqueamento.
Tolerância à falhas: Um sistema não deve ser corrompido por conta de falhas de poucas requisições, nesse sentido ele deve ser resiliente. Veja que uma maneira de superar esse desafio é através do tratamento de falhas tanto a nível de execução, quanto a nível de pré-processamento (como através de validações). Além disso, devem haver manutenções sistemáticas, além de reinícios preparados e bem agendados. Por exemplo, aplicar essas atualizações em momentos que o sistema é pouco utilizado.

## 3) 
**Pergunta**: Qual a importância do middleware em um sistema distribuído e como ele facilita a transparência da heterogeneidade dos componentes do sistema?
**Resposta**:
A importância de um middleware é justamente para oferecer um mecanismo do controle da funcionalidade de um sistema distribuído, assim como oferecer transparência da heterogeneidade de um sistema. Veja que um sistema distribuído, quanto melhor ele for desenvolvido, menos restrições irão existir quanto as especificações dos nós desses Sistema Distribuído, de forma que o "Middleware" é quem principalmente oferece essa funcionalidade. Pois, uma boa implementação de "Middleware" irá abstrair chamadas de sistemas da máquina independente do sistema operacional utilizado, por exemplo. Sendo assim, definida uma boa interface para um sistema distribuído, basta que as implementações do "Middleware" tomem conta de oferecer os mecanismos para que qualquer computador possa fazer parte da rede de nós do sistema distribuído. 
Nesse sentido, perceba que ele atua de modo muito importante para a transparência de heterogeneidade, pois como o "Middleware" abstrai essas informações, qualquer sistema pode fazer parte, aumentando a heterogeneidade de um sistema.

## 4)
**Pergunta**: O que é transparência em sistemas distribuídos? Descreva cada um dos tipos de transparência.
**Resposta**: 
Transparência, dentro de sistemas distribuídos, se refere a quão bem o sistema consegue esconder seus detalhes a fim de se tornar mais geral, sendo elas: de acesso, de localização, de migração, de replicação, de concorrência e de falhas.
De acesso: Veja que como estamos em um sistema heterogêneo, não queremos que nosso sistema exponha questões de arquitetura do sistema de acesso, do sistema operacional ou da lógica de organização dos arquivos.
De localização: O sistema não deve expor questões de localização do computador que está sendo acessado, de forma que qualquer computador é transparente para o usuário desde que ele atenda ao serviço.
De migração: O sistema não deve expor migrações para, por exemplo, balanceamento de carga ao seu usuário.
De replicação: O sistema não deve expor que está acessando uma cópia, de forma que tanto faz qual cópia o usuário está acessando. Veja que isso pode gerar um problema de validade e integridade entre diferentes cópias.
De concorrência: Um sistema não deve expor as questões usada para orquestrar diferentes processos ao seu usuário.
De falhas: Um sistema não deve expor aos seus usuários os mecanismos de recuperação de falhas, contudo isso pode ser complicado uma vez que estamos na rede.

## 5)
**Pergunta**: Explique como os conceitos de confiabilidade são aplicados em sistemas distribuídos, e como eles influenciam o design de sistemas tolerantes a falhas.

**Resposta**: 
Vamos listar características que definem um sistema ser confiável, sem listar de maneira exaustiva podemos comentar sobre a disponibilidade, confiabilidade (no sentido de serviço), segurança e manutenibilidade.
Um sistema disponível é aquele que consegue operar durante longos períodos de tempo, de nada adianta um sistema ser eficiente se ele está disponível apenas em certos dias da semana. Isso não atende os requisitos para a maioria dos usuários.
Um sistema confiável é aquele que consegue atender os chamados que estão sobre seu escopo, para o campo da computação esperamos que determinados pacotes tomem conta de determinadas tarefas e a popularidade dos pacotes está atrelada a quão bem eles realizam suas tarefas designadas. Um sistema confiável não deve atender todas as demandas de seus usuários, mas pelo menos deve atender bem as requisições que são designadas.
Um sistema seguro é aquele que na ocorrência de uma falha não exponha questões críticas do sistema, assim como possua alguns mecanismos de recuperação da falha.
Um sistema manutenível é aquele que é segmentado, bem documentado e possui uma equipe de desenvolvedores que conseguem resolver problemas em um tempo adequado.
Veja que essas características são muito importantes para o design de um sistema. Muitas vezes um sistema deve atender requisitos como: deve estar on-service em 90% do dia, deve atender todas as requisições do tipo X, não deve expor os dados do usuário devido a um bug de uma requisição e etc. Dessa forma, veja que tais requisitos já definem algumas implementações, como uso de criptografia, alta consistência de requisições do tipo X, como exemplo.

## 6)
**Pergunta**: Descreva os três tipos de escalabilidade em sistemas distribuídos tratados.

**Resposta**: 
Os três tipos de escalabilidade são: Tamanho, Geográfica e Administrativa.
**Tamanho**: Um aumento de capacidade nos nós computacionais deve compreender um aumento do processamento de requisições proporcional a esse aumento de capacidade. Por exemplo, aumento de processamento de 10% em uma CPU deve aumentar em algo próximo de 10% na quantidade de requisições deste nó.
**Geográfica**: O deslocamento geográfico dos nós de um sistema não deve aumentar significativamente o aumento de latência das respostas do sistema. Por exemplo, o deslocamento de um datacenter de SP para RJ não deve aumentar a latência na ordem de segundos.
**Administrativa**: O incremento de novas administrações a um sistema distribuído não deve ser acompanhado de um esforço significativo para modificação do sistema a fim de inserir administrações específicas dentro do sistema.

## 7)
**Pergunta**: Explique como a ciência de contexto e a autonomia são aplicadas em sistemas ubíquos e pervasivos. Quais são os desafios associados a esses requisitos?

**Resposta**:
**Ciência do contexto**: Coletar informações do ambiente, usuário e dispositivo a fim de adaptar funcionalidade do sistema.
**Autonomia**: Capacidade de um sistema tomar boas decisões e executar ações e independentes de aprovação humana.

Sistemas ubíquos são sistemas que estão presentes nas vidas do usuário de maneira que não exigem atenção constante do usuário, assim como os sistemas pervasivos são aqueles sistemas que estão dispostos geograficamente com sensores e geralmente se comunicam pela rede sem fio.
Dessa forma, a ciência de contexto e a autonomia, respectivamente, são aplicadas a esses sistema na maneira como os dados são interpretados para a criação de um estado, utilizando sensores para captação dos dados do ambiente (podendo utilizar informações dos usuários), e utilização de alguma ferramenta para tomada de decisão, podendo esse sistema tomar a decisão de maneira autônoma dependendo da sua autonomia.
Existem diversas dificuldades desses sistemas. Sendo eles, criação de infraestrutura confiável para esses sistemas. Note que quanto maior a adesão de um sistema, mais confiável ele deve ser e garantir isso em ambiente diversos é complicado. Confiabilidade nos dados coletados, os dados coletados são utilizados para tomar decisões ou atrapalham nesse processo. Privacidade dos usuários, um sistema de monitoramento residencial deve ser confiável a ponto de não expor as pessoas nas suas resisdências.

## 8)
**Pergunta**: Qual a principal diferença entre sistemas distribuídos e sistemas descentralizados e por que as ilustrações populares são consideradas não significativas.

**Resposta**:
A principal diferença entre sistemas distribuídos e sistemas descentralizados é o fato de que um sistema distribuído se relaciona em como um sistema deve operar, de um modo mais técnico podemos dizer que um sistema distribuído deve envolver diversos nós, geralmente dentro de uma rede, portanto, se refere a uma qualidade de design do sistema. Enquanto, um sistema descentralizado é relacionado com as políticas associadas a um sistema, por exemplo, um sistema da Microsoft está sujeito a decisões da Microsoft, portanto, a empresa detém esse projeto. Enquanto, um sistema como o BitTorrent possui maior liberdade para tomada de decisão dos seus usuários.

As imagens são consideradas não significativas, pois ambas podem representar sistemas distribuídos ou centralizados.

## 9)
**Pergunta**: Ao considerar a descentralização, qual seu principal objetivo e foco ao distribuir processos? Relacione isso com a "equivocada concepção" sobre soluções centralizadas em sistemas distribuídos, explicando como a distinção entre design lógico e físico (usando o DNS como exemplo) esclarece as questões.

**Respostas**: 
Considerando a descentralização como sendo o processo de descentralizar a importância administrativa de um sistema, o principal objetivo de distribuir processos diminuir os pontos únicos de falha e gargalos de desempenho. A distinção entre design lógico e físico se refere a separá-las a fim de analisar um sistema, por exemplo, um sistema de DNS pode ser entendido pelo usuário como um grande banco de dados de nomes de sites e suas traduções para IP. Contudo, fisicamente é inviável centralizar esse sistema, de forma que soluções descentralizadas e distribuídos são necessárias. Note também que não há uma entidade controladora do DNS, de forma que se torna uma solução descentralizada, contudo possui hierarquias e políticas (como a de caching) de acordo o nível desse nó dentro da hierarquia do DNS.

## 11)
**Pergunta**: Qual é o objetivo fundamental do compartilhamento de recursos em um sistema distribuído? Dê exemplos de recursos típicos e explique por que esse compartilhamento é desejável, tanto para usuários finais quanto para aplicações.
**Resposta**: O objetivo fundamental do compartilhamento de recursos é solucionar problemas que são inviáveis de serem resolvidos por uma única entidade, nesse sentido envolve a modelagem do problema a ser resolvido pensando nos problemas do compartilhamento de recursos. Como, por exemplo, problema de consistência entre os estados nos diferentes nós do sistema. Apesar desses problemas, o compartilhamento é desejável pois problemas são inviáveis de serem resolvidos sozinhos. Vamos usar como exemplo a internet como um sistema de compartilhamento de arquivos. Não há entidade conhecida (empresa/estado/pessoa) que consiga controlar todos os arquivos armazenados dentro da rede, dessa forma ainda é desejável que uma empresa X queira acessas o site de uma empresa Y para requisição de um serviço ou para conhecer suas atividades. Assim como, uma aplicação pode utilizar informações oferecidas pela internet para melhorar suas previsões de um determinado assunto, como por exemplo previsão de chuvas em uma determinada região mediante a informações oferecidas por uma API de um estabelecimento de meteorologia. Veja que a aplicação não deve se preocupar com a aquisição desses dados, portanto, é desejável esse compartilhamento de recursos.


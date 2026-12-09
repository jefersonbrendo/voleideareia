/**
 * BRINCADEIRAS E JOGOS RECREATIVOS: dados do módulo.
 *
 * COMO ADICIONAR UMA BRINCADEIRA
 * 1. Copie um objeto do array BRINCADEIRAS e cole no fim da lista (antes do `]`).
 * 2. Dê um `id` novo e único, só com letras minúsculas, números e hífen (ex.: 'pega-pega-da-rede').
 *    O id vira o endereço da brincadeira (#brincadeira-pega-pega-da-rede): não mude ids já publicados.
 * 3. Rode `npm test`: o teste confere ids repetidos e campos vazios.
 *
 * COMO PREENCHER CADA CAMPO
 *  id ........... endereço fixo da brincadeira (ver acima).
 *  nome ......... nome curto.
 *  resumo ....... uma linha: o que é a brincadeira.
 *  material ..... texto livre com o que precisa.
 *  jogadores .... texto livre ('8 ou mais', '2 duplas ou mais').
 *  tempo ........ texto livre ('10 a 15 min').
 *  comoJogar .... lista de passos curtos, na ordem.
 *  prendas ...... (opcional) lista de prendas, para brincadeiras que usam prenda.
 *  variacoes .... lista de variações.
 *  dica ......... uma frase.
 *  video ........ (opcional) caminho de um vídeo SEU dentro de public/, ex.: '/brincadeiras/selva-de-areia.mp4'.
 *                 Sem vídeo, a tela mostra só o texto. Não use vídeo de terceiros.
 *  capa ......... (opcional) imagem mostrada no lugar do vídeo antes de tocar, ex.: '/brincadeiras/selva-de-areia.jpg'.
 */
export interface Brincadeira {
  id: string
  nome: string
  resumo: string
  material: string
  jogadores: string
  tempo: string
  comoJogar: readonly string[]
  prendas?: readonly string[]
  variacoes: readonly string[]
  dica: string
  video?: string
  capa?: string
}

export const BRINCADEIRAS: readonly Brincadeira[] = [
  {
    id: 'selva-de-areia',
    nome: 'Selva de Areia',
    resumo: 'A queimada adaptada para a areia: quem é atingido sai, e o último que sobra vence.',
    material: '1 a 2 bolas leves, cones para marcar a área',
    jogadores: '8 ou mais',
    tempo: '10 a 15 min',
    comoJogar: [
      'Marque um quadrado na areia com os cones.',
      'Escolha 2 ou 3 alunos para ficarem do lado de fora como "caçadores". Os demais correm dentro do quadrado.',
      'Os caçadores lançam a bola por baixo, na altura das pernas, tentando acertar quem está dentro.',
      'Quem é atingido sai do quadrado e vira caçador.',
      'Vence o último aluno que não for atingido.',
    ],
    variacoes: [
      'Quem pegar a bola no ar sem deixar cair "salva" um colega que já saiu.',
      'Use duas bolas ao mesmo tempo para acelerar o jogo.',
    ],
    dica: 'Só vale acertar abaixo da cintura.',
    video: '/brincadeiras/selva-de-areia.mp4',
    capa: '/brincadeiras/selva-de-areia.jpg',
  },
  {
    id: 'volencol',
    nome: 'Volençol',
    resumo: 'Duplas seguram um lençol ou toalha e lançam a bola por cima da rede para a dupla do outro lado pegar.',
    material: '1 lençol ou toalha grande por dupla, 1 bola',
    jogadores: '2 duplas ou mais (pode ter várias duplas por lado)',
    tempo: '10 a 15 min',
    comoJogar: [
      'Cada dupla segura o lençol pelas pontas.',
      'A bola começa no lençol de uma das duplas.',
      'A dupla estica o lençol junto e arremessa a bola por cima da rede.',
      'A dupla do outro lado tem que aparar a bola no lençol sem deixar cair.',
      'É ponto quando a bola cai na areia.',
    ],
    variacoes: [
      'A dupla que recebe precisa devolver de primeira, sem segurar a bola no lençol.',
      'Coloque 3 ou 4 alunos por lençol.',
    ],
    dica: 'Combinem a contagem "1, 2, 3" antes de puxar o lençol.',
    video: '/brincadeiras/volencol.mp4',
    capa: '/brincadeiras/volencol.jpg',
  },
  {
    id: 'derrubar-a-cadeira',
    nome: 'Derrubar a Cadeira',
    resumo: 'Um alvo do outro lado da rede: quem derrubar faz o ponto.',
    material: '1 cadeira de praia, cone ou garrafa, bolas',
    jogadores: '4 ou mais',
    tempo: '10 min',
    comoJogar: [
      'Coloque o alvo no fundo da quadra adversária.',
      'Divida a turma em duas filas.',
      'Cada aluno tem uma tentativa de saque (ou de ataque) para acertar o alvo.',
      'Derrubou o alvo, ponto para a equipe.',
    ],
    variacoes: [
      'Use alvos com pontuações diferentes: cadeira vale 1 ponto, garrafa vale 3.',
      'O professor muda o alvo de lugar a cada rodada.',
    ],
    dica: 'Para iniciantes, aproxime o alvo da rede.',
    video: '/brincadeiras/derrubar-a-cadeira.mp4',
    capa: '/brincadeiras/derrubar-a-cadeira.jpg',
  },
  {
    id: 'desafio-do-cesto',
    nome: 'Desafio do Cesto',
    resumo: 'Acertar a bola dentro de um cesto ou balde do outro lado.',
    material: '1 cesto, balde ou caixa; bolas',
    jogadores: '2 ou mais',
    tempo: '10 min',
    comoJogar: [
      'Posicione o cesto na quadra.',
      'Cada aluno tenta colocar a bola dentro do cesto usando o fundamento que o professor escolher: toque, manchete ou saque.',
      'Bola dentro do cesto vale ponto.',
      'Vence quem fizer mais pontos em 3 rodadas.',
    ],
    variacoes: [
      'Um colega segura o cesto e pode se mexer para ajudar.',
      'O cesto vai se afastando a cada acerto.',
    ],
    dica: 'Quem errar três vezes seguidas pode chegar um passo mais perto.',
    video: '/brincadeiras/desafio-do-cesto.mp4',
    capa: '/brincadeiras/desafio-do-cesto.jpg',
  },
  {
    id: 'saque-vendado',
    nome: 'Saque Vendado',
    resumo: 'O aluno saca de olhos vendados enquanto a turma orienta pela voz.',
    material: '1 venda ou faixa, bolas',
    jogadores: '4 ou mais',
    tempo: '10 min',
    comoJogar: [
      'Um aluno fica vendado na linha de saque.',
      'A equipe dele grita orientações: "mais forte", "mais para a esquerda".',
      'Ele tem 2 tentativas de passar a bola por cima da rede.',
      'Passou e caiu dentro da quadra, é ponto.',
    ],
    variacoes: [
      'Só um colega pode orientar.',
      'O lado de lá fica em silêncio, ou tenta confundir com orientações falsas.',
    ],
    dica: 'Deixe o aluno sentir a bola e a distância da rede antes de vendar.',
    video: '/brincadeiras/saque-vendado.mp4',
    capa: '/brincadeiras/saque-vendado.jpg',
  },
  {
    id: 'errou-levou',
    nome: 'Errou, Levou!',
    resumo: 'Jogo normal em que quem erra paga uma prenda divertida.',
    material: 'Bola, rede',
    jogadores: '4 ou mais',
    tempo: '10 a 15 min',
    comoJogar: [
      'Joguem em rodízio ou numa sequência de passes.',
      'Quem errar paga na hora uma prenda leve, sorteada pela turma.',
      'Depois da prenda, o jogo segue.',
    ],
    prendas: [
      '5 polichinelos',
      'Dancinha de 5 segundos',
      'Imitar um bicho',
      'Correr até a linha e voltar',
      'Falar o nome de trás para frente',
    ],
    variacoes: [
      'A turma vota a prenda.',
      'O professor também paga quando erra.',
    ],
    dica: 'Prendas sempre leves e que façam todo mundo rir junto, nunca de um aluno.',
    video: '/brincadeiras/errou-levou.mp4',
    capa: '/brincadeiras/errou-levou.jpg',
  },
  {
    id: 'jokenpo-na-areia',
    nome: 'Jokenpô na Areia',
    resumo: 'Aquecimento sem bola em que as equipes disputam no pedra, papel e tesoura e correm para avançar.',
    material: 'Cones para marcar as duas bases',
    jogadores: '6 ou mais',
    tempo: '5 a 10 min',
    comoJogar: [
      'Duas equipes em fila, uma de frente para a outra, em lados opostos.',
      'O primeiro de cada fila corre ao encontro do outro.',
      'No encontro, os dois jogam jokenpô.',
      'Quem perde volta para o fim da sua fila e sai o próximo da fila dele. Quem ganha segue avançando.',
      'É ponto quando um aluno chega à base adversária.',
    ],
    variacoes: [
      'Mude o deslocamento a cada rodada: de lado, de costas, saltando.',
    ],
    dica: 'Ótimo para os primeiros minutos da aula.',
    video: '/brincadeiras/jokenpo-na-areia.mp4',
    capa: '/brincadeiras/jokenpo-na-areia.jpg',
  },
  {
    id: 'quem-coleta-mais',
    nome: 'Quem Coleta Mais',
    resumo: 'Corrida para recolher cones ou bolinhas espalhados pela quadra.',
    material: '15 a 30 cones, bolinhas ou tampinhas; 1 balde por equipe',
    jogadores: '4 ou mais, em 2 ou mais equipes',
    tempo: '5 a 10 min',
    comoJogar: [
      'Espalhe os objetos pela areia.',
      'Cada equipe tem um balde na sua base.',
      'Ao sinal, sai um aluno por vez: ele corre, pega um objeto e traz para o balde da equipe.',
      'Vence a equipe com mais objetos quando acabarem os objetos da quadra.',
    ],
    variacoes: [
      'Objetos de cores diferentes valem pontos diferentes.',
      'Vale "roubar" do balde da outra equipe.',
    ],
    dica: 'Use como aquecimento ou como prêmio no fim da aula.',
    video: '/brincadeiras/quem-coleta-mais.mp4',
    capa: '/brincadeiras/quem-coleta-mais.jpg',
  },
  {
    id: 'jogo-da-velha',
    nome: 'Jogo da Velha',
    resumo: 'Jogo da velha gigante no chão: cada bola bem devolvida dá direito a colocar uma peça no tabuleiro.',
    material: '9 arcos (ou 9 quadrados riscados na areia), 3 cones de uma cor e 3 pratinhos de outra cor, 2 bolas, rede',
    jogadores: '6 ou mais, em 2 equipes',
    tempo: '10 a 15 min',
    comoJogar: [
      'Monte o tabuleiro perto da rede: 9 arcos no chão, em 3 fileiras de 3. Deixe as 3 peças de cada equipe ao lado do tabuleiro.',
      'Cada equipe faz uma fila do outro lado da rede. Um aluno de cada equipe fica do lado do tabuleiro: ele é o passador.',
      'O primeiro da fila lança a bola por cima da rede para o passador da sua equipe.',
      'O passador devolve de toque ou de manchete para o colega que lançou.',
      'Devolução boa (passou a rede e o colega segurou): o passador corre, pega uma peça da sua equipe e coloca num arco livre.',
      'Depois de colocar a peça, o passador vai para o fim da fila e o aluno que lançou passa a ser o novo passador.',
      'Vence a equipe que primeiro fechar uma linha de 3 peças, na horizontal, na vertical ou na diagonal.',
    ],
    variacoes: [
      'Se as 3 peças já estiverem no tabuleiro e ninguém fechou a linha, a cada nova devolução boa a equipe muda uma das suas peças de arco.',
      'Iniciantes: quem lança fica mais perto da rede e joga a bola mais alta.',
      'Avançados: só vale a peça se a devolução for de toque.',
    ],
    dica: 'Sem arcos, risque os 9 quadrados na areia com o pé; tampinhas ou garrafinhas servem de peça.',
    video: '/brincadeiras/jogo-da-velha.mp4',
    capa: '/brincadeiras/jogo-da-velha.jpg',
  },
]

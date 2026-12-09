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
    resumo: 'Corrida para mergulhar na areia e pegar uma bola antes dos colegas: quem fica sem bola sai da rodada.',
    material: 'Bolas (uma a menos que o número de alunos), linhas da quadra',
    jogadores: '6 ou mais',
    tempo: '10 a 15 min',
    comoJogar: [
      'Enfileire as bolas no meio da quadra, uma a menos que o número de alunos.',
      'Todos ficam agachados na linha de fundo, em posição de largada.',
      'Ao sinal, todos correm e mergulham na areia para pegar uma bola.',
      'Quem ficar sem bola sai da rodada. Os outros devolvem as bolas para o meio.',
      'A cada rodada, tire mais uma bola. Vence quem pegar a última.',
    ],
    variacoes: [
      'Mude a posição de largada: deitado de barriga para baixo, sentado ou de costas para as bolas.',
      'Quem pegou a bola só fica com ela se fizer 3 toques para cima sem deixar cair.',
    ],
    dica: 'Na areia fofa, todo mundo pode mergulhar sem medo: ótimo para perder a vergonha de ir ao chão na defesa.',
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
    resumo: 'O aluno tenta colocar a bola dentro do cesto; se errar, sai correndo e a turma joga bola nele.',
    material: '1 cesto, balde ou lixeira; bolas leves (uma por aluno)',
    jogadores: '6 ou mais',
    tempo: '10 a 15 min',
    comoJogar: [
      'Coloque o cesto no meio da quadra. A turma fica em volta, cada um com uma bola.',
      'Um aluno por vez vai para perto do cesto. Um colega lança a bola para ele.',
      'Ele tenta colocar a bola dentro do cesto com toque ou manchete.',
      'Acertou: ponto, e vai o próximo.',
      'Errou: ele sai correndo até a linha combinada e a turma tenta acertá-lo com as bolas.',
    ],
    variacoes: [
      'Bola que bate na borda do cesto não vale: repete a tentativa.',
      'Defina o fundamento da rodada: só toque, ou só manchete.',
      'O cesto vai se afastando a cada acerto.',
    ],
    dica: 'Use bolas leves e combine que só vale acertar abaixo da cintura.',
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
    resumo: 'Um aluno passa de manchete para derrubar os cones; se errar, a turma que está atrás joga bola nele.',
    material: '8 a 10 cones (o alvo), 1 cone para marcar o lugar do aluno, bolas leves',
    jogadores: '6 ou mais',
    tempo: '10 a 15 min',
    comoJogar: [
      'Monte o alvo: um grupo de cones na frente, perto do professor.',
      'Um aluno fica no meio da quadra, ao lado de um cone, de frente para o alvo.',
      'O resto da turma fica em fila lá atrás, cada um com uma bola.',
      'O professor lança a bola e o aluno passa de manchete tentando derrubar um dos cones do alvo.',
      'Derrubou: ponto, e entra o próximo. Errou: a turma de trás joga as bolas nele.',
    ],
    variacoes: [
      'Cones de cores diferentes valem pontos diferentes.',
      'Troque o fundamento: passe de toque em vez de manchete.',
      'O professor também entra na vez e leva bolada se errar.',
    ],
    dica: 'Use bolas leves, combine que só vale abaixo da cintura e deixe a turma lançar só depois do erro.',
    video: '/brincadeiras/errou-levou.mp4',
    capa: '/brincadeiras/errou-levou.jpg',
  },
  {
    id: 'jokenpo-na-areia',
    nome: 'Jokenpô na Areia',
    resumo: 'Aquecimento sem bola: os alunos correm de base em base e disputam cones no pedra, papel e tesoura.',
    material: '5 cones por base (4 ou 5 bases espalhadas pela quadra)',
    jogadores: '8 ou mais',
    tempo: '5 a 10 min',
    comoJogar: [
      'Espalhe as bases pela quadra, cada uma com uma fileira de 5 cones. Um aluno fica em cada base: ele é o dono da base.',
      'Os outros alunos correm pela quadra e escolhem uma base.',
      'Chegando na base, o aluno joga jokenpô com o dono.',
      'Ganhou: pega um cone da base e corre para outra. Perdeu: corre para outra base sem pegar nada.',
      'Quando acabar o tempo, vence quem tiver mais cones. Troque os donos das bases e comece de novo.',
    ],
    variacoes: [
      'Mude o deslocamento a cada rodada: de lado, de costas, saltando.',
      'Quem perder faz 5 polichinelos antes de correr para outra base.',
    ],
    dica: 'Ótimo para os primeiros minutos da aula: aquece e deixa a turma rindo.',
    video: '/brincadeiras/jokenpo-na-areia.mp4',
    capa: '/brincadeiras/jokenpo-na-areia.jpg',
  },
  {
    id: 'quem-coleta-mais',
    nome: 'Quem Coleta Mais',
    resumo: 'Para treinar o toque: cada toque certo por cima da rede vale correr e buscar um arco para a equipe.',
    material: '15 a 30 arcos ou cones espalhados pela quadra, bolas, rede',
    jogadores: '4 ou mais, em 2 ou mais equipes',
    tempo: '10 min',
    comoJogar: [
      'Espalhe os arcos (ou cones) no chão, do lado da quadra onde ficam os alunos.',
      'Cada equipe faz uma fila perto da rede.',
      'O primeiro da fila recebe a bola e passa de toque por cima da rede.',
      'Se o toque passou a rede, ele corre, pega um arco e leva para a base da equipe.',
      'Volta para o fim da fila e sai o próximo. Vence a equipe com mais arcos quando acabarem.',
    ],
    variacoes: [
      'Iniciantes: o aluno pode jogar a bola para si mesmo antes de dar o toque.',
      'Arcos de cores diferentes valem pontos diferentes.',
      'Avançados: o toque precisa cair dentro de uma área marcada do outro lado.',
    ],
    dica: 'Use como aquecimento do toque ou como prêmio no fim da aula.',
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

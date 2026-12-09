import type { ModuloConfig } from '../config/modulos'
import { BRINCADEIRAS, type Brincadeira } from '../data/brincadeiras'
import { cabecalho } from './cabecalho'
import type { Contexto } from './contexto'
import { h, svg, ICONES } from './dom'

/** Cor dos cards e das etiquetas do módulo (laranja das seções de preparação). */
const COR = '#F07B0F'

export function rotaDaBrincadeira(id: string): string {
  return `brincadeira-${id}`
}

/** "8 ou mais (pode ter...)" -> "8 ou mais": o card mostra só o essencial. */
function jogadoresCurto(b: Brincadeira): string {
  return b.jogadores.replace(/\s*\(.*\)\s*$/, '')
}

function pilula(icone: string, texto: string): HTMLElement {
  return h('span', { cls: 'jogo-pill', html: svg(icone) }, h('span', null, texto))
}

/** Card no mesmo formato dos jogos de competição. */
function cartaoDaBrincadeira(b: Brincadeira): HTMLElement {
  const corpo = h('div', { cls: 'jogo-card-body' },
    h('div', { cls: 'jogo-nome' }, b.nome),
    h('p', { cls: 'jogo-obj' }, b.resumo),
    h('div', { cls: 'jogo-meta' }, pilula(ICONES.pessoas, jogadoresCurto(b)), pilula(ICONES.relogio, b.tempo)),
  )
  const card = h('button', { cls: 'jogo-card', style: `--cc:${COR}`, 'data-brincadeira': b.id, 'aria-label': b.nome },
    corpo, h('span', { cls: 'jogo-chev', html: svg(ICONES.avancar) }))
  card.addEventListener('click', () => { window.location.hash = `#${rotaDaBrincadeira(b.id)}` })
  return card
}

export function renderListaBrincadeiras(modulo: ModuloConfig): DocumentFragment {
  const frag = document.createDocumentFragment()
  frag.append(cabecalho({ titulo: modulo.nome, etiqueta: 'BÔNUS', detalhe: `• ${BRINCADEIRAS.length} brincadeiras`, voltarPara: 'home' }))
  frag.append(h('div', { cls: 'page', style: 'padding-bottom:80px' },
    h('div', { cls: 'comp-hero' },
      h('h1', { cls: 'comp-hero-title' }, 'Brincadeiras e Jogos'),
      h('p', { cls: 'comp-hero-sub' }, `${BRINCADEIRAS.length} brincadeiras prontas para uma aula diferente. Escolha uma e veja como montar e jogar.`),
    ),
    h('div', { cls: 'comp-cards' }, ...BRINCADEIRAS.map(cartaoDaBrincadeira)),
  ))
  return frag
}

export function renderBrincadeira(ctx: Contexto, modulo: ModuloConfig, id: string): DocumentFragment {
  const indice = BRINCADEIRAS.findIndex((b) => b.id === id)
  if (indice < 0) { ctx.irPara(modulo.rota); return document.createDocumentFragment() }
  const b = BRINCADEIRAS[indice]
  const numero = String(indice + 1).padStart(2, '0')

  const frag = document.createDocumentFragment()
  frag.append(cabecalho({ titulo: b.nome, etiqueta: `BRINCADEIRA ${numero}`, corEtiqueta: COR, detalhe: `• ${b.tempo}`, voltarPara: modulo.rota }))

  const page = h('div', { cls: 'page ex-page' })
  page.insertAdjacentHTML('beforeend', `
    <div class="progresso">
      <div class="progresso-txt"><span></span><span>Brincadeiras</span></div>
      <div class="progresso-barra"><i style="width:${((indice + 1) / BRINCADEIRAS.length) * 100}%;background:${COR}"></i></div>
    </div>`)
  page.querySelector('.progresso-txt span')!.textContent = `Brincadeira ${indice + 1} de ${BRINCADEIRAS.length}`

  if (b.video) {
    // preload 'none': o vídeo só baixa quando a pessoa toca no play (a capa aparece antes).
    // Os vídeos tocam sempre sem áudio: se a pessoa tentar ligar o som no player, ele volta para mudo.
    const video = h('video', { src: b.video, poster: b.capa, controls: true, playsinline: true, muted: true, preload: b.capa ? 'none' : 'metadata', 'aria-label': `Vídeo: ${b.nome}` })
    video.muted = true
    video.addEventListener('volumechange', () => { if (!video.muted) video.muted = true })
    page.append(h('div', { cls: 'ex-hero' }, h('figure', { cls: 'diag-hero cda-video-brincadeira' }, video)))
  }

  const info = (icone: string, rotulo: string, valor: string, cheio = false) =>
    h('div', { cls: `info-tile${cheio ? ' full' : ''}`, html: svg(icone) }, h('div', null, h('small', null, rotulo), h('strong', null, valor)))
  page.append(
    h('h2', { cls: 'ex-titulo' }, b.nome),
    h('div', { cls: 'info-grid' },
      info(ICONES.relogio, 'Tempo', b.tempo),
      info(ICONES.pessoas, 'Jogadores', b.jogadores),
      info(ICONES.caixa, 'Material', b.material, true),
    ),
  )

  type Aba = 'jogar' | 'variar'
  let aba: Aba = 'jogar'
  const seg = h('div', { cls: 'seg', role: 'tablist' })
  const conteudo = h('div', null)
  const bloco = (icone: string, titulo: string, ...filhos: HTMLElement[]) =>
    h('section', { cls: 'bloco' }, h('h3', { html: svg(icone) }, titulo), ...filhos)
  const marcadores = (itens: readonly string[]) => h('ul', { cls: 'bullet-list' },
    ...itens.map((t) => h('li', { cls: 'bullet-item' }, h('span', { cls: 'bullet-dot' }), h('span', null, t))))

  const pintar = (): void => {
    seg.querySelectorAll('button').forEach((botao) => {
      const ativa = (botao as HTMLElement).dataset.k === aba
      botao.classList.toggle('active', ativa)
      botao.setAttribute('aria-selected', String(ativa))
    })
    conteudo.replaceChildren()
    if (aba === 'jogar') {
      conteudo.append(
        bloco(ICONES.alvo, 'A brincadeira', h('div', { cls: 'caixa caixa-objetivo' }, b.resumo)),
        bloco(ICONES.lista, 'Como jogar', h('ul', { cls: 'step-list' },
          ...b.comoJogar.map((p, i) => h('li', { cls: 'step-item' }, h('span', { cls: 'step-num' }, String(i + 1)), h('span', { cls: 'step-text' }, p))))),
      )
      if (b.prendas?.length) conteudo.append(bloco(ICONES.lista, 'Lista de prendas', marcadores(b.prendas)))
    } else {
      conteudo.append(
        bloco(ICONES.camadas, 'Variações', marcadores(b.variacoes)),
        bloco(ICONES.alerta, 'Dica do professor', h('div', { cls: 'caixa caixa-meta' }, b.dica)),
      )
    }
  }
  for (const [k, rotulo] of [['jogar', 'Como jogar'], ['variar', 'Variações e dica']] as Array<[Aba, string]>) {
    const botao = h('button', { role: 'tab', 'data-k': k }, rotulo)
    botao.addEventListener('click', () => { aba = k; pintar() })
    seg.append(botao)
  }
  pintar()
  page.append(seg, conteudo)
  frag.append(page)

  const anterior = indice > 0 ? BRINCADEIRAS[indice - 1] : null
  const proxima = indice < BRINCADEIRAS.length - 1 ? BRINCADEIRAS[indice + 1] : null
  const bAnt = h('button', { cls: 'btn-sec', 'aria-label': 'Brincadeira anterior', html: svg(ICONES.voltar) })
  const bProx = h('button', { cls: 'btn-sec', 'aria-label': 'Próxima brincadeira', html: svg(ICONES.avancar) })
  const bTodas = h('button', { cls: 'btn-pri' }, 'Todas as brincadeiras')
  if (anterior) bAnt.addEventListener('click', () => { window.location.hash = `#${rotaDaBrincadeira(anterior.id)}` }); else bAnt.setAttribute('disabled', '')
  if (proxima) bProx.addEventListener('click', () => { window.location.hash = `#${rotaDaBrincadeira(proxima.id)}` }); else bProx.setAttribute('disabled', '')
  bTodas.addEventListener('click', () => ctx.irPara(modulo.rota))
  frag.append(h('div', { cls: 'acao-bar' }, h('div', { cls: 'acao-bar-inner' }, bAnt, bTodas, bProx)))
  return frag
}

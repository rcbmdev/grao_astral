import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../anim/gsap'
import { reveal } from '../anim/receitas'
import { inicio } from '../content'
import { useMedia } from '../hooks/useMedia'
import { CALOR, GIROS, novoRoteiro, POSES, type Roteiro } from '../three/roteiro'

// O three.js vem num arquivo à parte, carregado depois do texto: o hero aparece sem esperar o 3D.
const CenaPacote = lazy(() => import('../three/CenaPacote'))

/**
 * 1 · Início: a frase da marca e o roteiro em 4 atos (roteiro_scroll.md).
 *
 * O texto dos 4 atos está todo aqui no JSX: a animação só revela. Três jeitos de mostrar:
 * - "cena" (desktop, com movimento): o hero fica preso (pin) e a rolagem (scrub) passa pelos atos,
 *   revelando um ato por vez e comandando a cena 3D;
 * - "imagens" (desktop, movimento reduzido): sem animação, cada ato com a imagem do seu estado final;
 * - "celular" (abaixo de 768 px): sem 3D, com a imagem do ato 3; os atos aparecem ao rolar.
 */
type Modo = 'cena' | 'imagens' | 'celular'

// geradas por `npm run imagens:atos` (scripts/imagens-atos.mjs), 988 × 1296 px
const imagem = (n: number) => `${import.meta.env.BASE_URL}hero/ato-${n}.webp`

export function Inicio() {
  const reduzido = useMedia('(prefers-reduced-motion: reduce)')
  const celular = useMedia('(max-width: 767px)')
  const modo: Modo = celular ? 'celular' : reduzido ? 'imagens' : 'cena'

  const secao = useRef<HTMLElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const roteiro = useRef<Roteiro>(novoRoteiro())

  useLayoutEffect(() => {
    if (reduzido) return                       // estado final: o HTML já é ele
    const r = roteiro.current
    const q = gsap.utils.selector(secao)
    const atos = q<HTMLElement>('[data-ato]')
    const partes = (i: number) => atos[i].querySelectorAll('[data-parte]')
    const marca = (i: number) => atos[i].querySelector('[data-marca]')

    const ctx = gsap.context(() => {
      // entrada ao carregar (ato 1): título e primeiro ato sobem (power3.out, 0,7 s, stagger 0,12)
      const entrada = gsap.timeline()
      reveal(entrada, q('[data-abertura]'))
      reveal(entrada, partes(0), { at: 0.25 })

      if (modo === 'celular') {
        // sem 3D e sem pin: cada ato seguinte aparece quando entra na tela, e não sai mais
        reveal(entrada, q('[data-imagem]'), { at: 0.35 })
        atos.slice(1).forEach(ato => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: ato, start: 'top 85%', toggleActions: 'play none none none' } })
          reveal(tl, ato.querySelectorAll('[data-parte]'))
        })
        return
      }

      // ---- modo cena ----
      Object.assign(r, novoRoteiro())
      entrada.to(r, { queda: 1, duration: 1.4, ease: 'none' }, 0)        // grãos caem (cada um com power3.out, em Graos.tsx)
      entrada.fromTo(marca(0), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'power3.out' }, 0.3)

      // rolagem: 4 atos, cada um com pelo menos 1,5 de "hold" antes de passar ao próximo (regra 8)
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },          // deslocamentos (câmera, giro, luz): power2.inOut (regra 9)
        scrollTrigger: {
          trigger: palco.current,
          pin: true,
          start: 'top top',
          end: () => '+=' + innerHeight * 3.2,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      const hold = () => tl.to({}, { duration: 1.5 })
      const passar = (de: number, para: number) => {
        const rot = `para${para + 1}`
        tl.addLabel(rot)
        reveal(tl, partes(para), { at: rot })                                  // entra o texto do ato (power3.out)
        tl.to(marca(de), { autoAlpha: 0, duration: 0.4 }, rot)                 // o marcador muda de ato; o texto anterior fica
        tl.fromTo(marca(para), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'power3.out', immediateRender: false }, rot)
        return rot
      }

      tl.addLabel('ato1')
      hold()

      // ato 2 · Torra: o pacote gira 180° e a luz esquenta para terracota
      const p2 = passar(0, 1)
      tl.to(r, { giro: GIROS.ato2, calor: CALOR.ato2, duration: 1.2 }, p2)
      tl.to(r.cam, { ...POSES.ato2, duration: 1.2 }, p2)
      tl.addLabel('ato2')
      hold()

      // ato 3 · Produto: a câmera chega perto do rótulo com o logo
      const p3 = passar(1, 2)
      tl.to(r, { giro: GIROS.ato3, calor: CALOR.ato3, duration: 1.2 }, p3)
      tl.to(r.cam, { ...POSES.ato3, duration: 1.2 }, p3)
      tl.addLabel('ato3')
      hold()

      // ato 4 · Para empresas: o pacote se multiplica numa pilha. Só a última cópia (o topo) é elástica (back.out)
      const p4 = passar(2, 3)
      tl.to(r, { giro: GIROS.ato4, duration: 1.2 }, p4)
      tl.to(r.cam, { ...POSES.ato4, duration: 1.2 }, p4)
      tl.to(r.pilha.slice(0, -1).map(c => c), { p: 1, duration: 0.8, stagger: 0.12 }, `${p4}+=0.2`)
      tl.to(r.pilha[r.pilha.length - 1], { p: 1, duration: 0.8, ease: 'back.out(1.6)' }, `${p4}+=0.56`)
      tl.addLabel('ato4')
      hold()

      // só em desenvolvimento: para os testes e para gerar as imagens dos atos (scripts/imagens-atos.mjs)
      if (import.meta.env.DEV) {
        (window as { __roteiro?: unknown }).__roteiro = {
          irPara: (ato: string) => scrollTo(0, tl.scrollTrigger!.labelToScroll(ato)),
          estado: r,
        }
      }
    }, secao)

    // fontes carregadas mudam a altura do texto: recalcula onde o pin começa e termina
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    return () => ctx.revert()
  }, [modo, reduzido])

  const cena = modo === 'cena'

  return (
    <section id="inicio" ref={secao} aria-labelledby="inicio-titulo">
      <div
        ref={palco}
        className={`mx-auto grid max-w-6xl gap-10 px-5 md:px-8 ${
          cena ? 'h-svh grid-cols-[1.05fr_0.95fr] items-center gap-12 py-10' : 'py-14 md:py-20'
        }`}
      >
        <div>
          <p data-abertura className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-accent md:text-sm">
            {inicio.kicker}
          </p>
          <h1
            id="inicio-titulo"
            data-abertura
            className={`mt-4 font-semibold leading-[1.02] tracking-[-0.02em] text-fg ${
              cena ? 'text-5xl [@media(max-height:760px)]:text-4xl' : 'text-5xl md:text-6xl'
            }`}
          >
            {inicio.titulo}
          </h1>

          {modo === 'celular' && (
            <img
              data-imagem
              src={imagem(3)}
              alt={inicio.imagens[2]}
              width={988}
              height={1296}
              className="mascara-cena mt-8 h-auto w-full"
            />
          )}

          <ol className={`relative ${cena ? 'mt-9 space-y-6 [@media(max-height:760px)]:mt-6 [@media(max-height:760px)]:space-y-4' : 'mt-12 space-y-10'}`}>
            {inicio.atos.map((ato, i) => (
              <li
                key={ato.numero}
                data-ato
                className={`relative ${modo === 'imagens' ? 'grid grid-cols-[1fr_0.9fr] items-center gap-12' : ''}`}
              >
                {cena && (
                  // marcador do ato ativo: só decoração, por isso pode sair quando o próximo ato entra
                  <span data-marca aria-hidden="true" className="absolute top-1 -left-5 h-[calc(100%-0.25rem)] w-0.5 origin-top scale-y-0 bg-accent-fill" />
                )}
                <div>
                  <p data-parte className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    {ato.numero} · {ato.nome}
                  </p>
                  <h2 data-parte className="mt-1.5 text-2xl font-semibold leading-tight text-fg md:text-3xl [@media(max-height:760px)]:text-2xl">
                    {ato.titulo}
                  </h2>
                  <p data-parte className="mt-1.5 max-w-md leading-relaxed text-fg-muted">
                    {ato.apoio}
                    {ato.link && (
                      <>
                        {' '}
                        <a href={ato.link.href} className="font-semibold whitespace-nowrap text-accent underline decoration-accent-fill underline-offset-4">
                          {ato.link.label} →
                        </a>
                      </>
                    )}
                  </p>
                </div>
                {modo === 'imagens' && (
                  <img src={imagem(i + 1)} alt={inicio.imagens[i]} width={988} height={1296} loading={i ? 'lazy' : 'eager'} className="mascara-cena h-auto w-full max-w-xs justify-self-center" />
                )}
              </li>
            ))}
          </ol>
        </div>

        {cena && (
          <div className="h-full min-h-0">
            <Suspense fallback={<div className="h-full w-full" />}>
              <CenaPacote roteiro={roteiro.current} />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  )
}

import { Decal, Environment, Lightformer, SoftShadows } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { type Group, MeshStandardMaterial, type Texture } from 'three'
import { type Controle, novoControle } from './controle'
import { ESTAMPA, criarEstampa } from './estampa'
import { PACOTE, frente, geometriaDoCorpo } from './forma'
import { Graos } from './Graos'
import { criarKraft } from './kraft'
import { lerTokens, type Token } from './tokens'

// Pacote stand-up da Grão Austral, só com primitivas: corpo deformado (forma.ts), topo dobrado,
// válvula redonda, papel kraft gerado no código (kraft.ts) e a estampa (logo.svg) com verniz.
// Em volta, grãos de café em órbita (Graos.tsx). Sem HDR e sem modelo carregado: o reflexo do verniz
// vem de um ambiente montado aqui com Lightformers, nas cores dos tokens.
//
// Interação: arrastar gira o pacote (com inércia ao soltar); no desktop ele inclina na direção do mouse,
// no celular na direção em que o aparelho é inclinado. Com prefers-reduced-motion nada se move sozinho:
// o pacote só gira enquanto é arrastado.

type Vista = 'frente' | 'lado' | 'cima'
// Só em desenvolvimento: ?vista=frente|lado|cima fixa a câmera e para o giro, para conferir a modelagem.
const vista = (import.meta.env.DEV ? new URLSearchParams(location.search).get('vista') : null) as Vista | null

const CAMERA: Record<Vista | 'padrao', { pos: [number, number, number]; alvo: [number, number, number] }> = {
  padrao: { pos: [0.35, 2.2, 7.6], alvo: [0.35, 1.15, 0] },   // alvo à direita do pacote: sobra lugar para a sombra
  frente: { pos: [0, 1.3, 7.4], alvo: [0, 1.2, 0] },
  lado: { pos: [0, 1.3, 7.4], alvo: [0, 1.2, 0] },
  cima: { pos: [0, 7.6, 1], alvo: [0, 0.9, 0] },
}
const GIRO_INICIAL: Record<Vista | 'padrao', number> = { padrao: -0.45, frente: 0, lado: Math.PI / 2, cima: -0.45 }
const ABA = 0.42                          // altura da aba dobrada
const VELOCIDADE = (Math.PI * 2) / 28    // giro sozinho: uma volta a cada 28 s
const INERCIA = 1.3                       // quanto mais alto, mais rápido a velocidade do arraste volta ao giro normal
const INCLINA = { y: 0.35, x: 0.14 }      // inclinação máxima (rad) na direção do mouse ou do aparelho
const DECAL = {
  posicao: [0, -0.32, 0.3] as [number, number, number],
  escala: [1.02, 1.02 / (ESTAMPA.largura / ESTAMPA.altura), 0.7] as [number, number, number],
}
const CENTRO_Y = 1.2                      // a inclinação gira em volta do meio do pacote, não do chão

const limitar = (v: number) => Math.max(-1, Math.min(1, v))

function useMedia(consulta: string) {
  const [sim, setSim] = useState(() => matchMedia(consulta).matches)
  useEffect(() => {
    const mq = matchMedia(consulta)
    const mudar = () => setSim(mq.matches)
    mq.addEventListener('change', mudar)
    return () => mq.removeEventListener('change', mudar)
  }, [consulta])
  return sim
}

function Camera({ alvo }: { alvo: [number, number, number] }) {
  const camera = useThree(s => s.camera)
  useEffect(() => camera.lookAt(...alvo), [camera, alvo])
  return null
}

/** Dá ao controle o invalidate do canvas, para a cena parada (frameloop "demand") redesenhar durante o arraste. */
function LigarControle({ controle }: { controle: React.RefObject<Controle> }) {
  const invalidate = useThree(s => s.invalidate)
  useEffect(() => { controle.current.invalidar = () => invalidate() }, [controle, invalidate])
  return null
}

type PropsPacote = { cores: Record<Token, string>; animado: boolean; controle: React.RefObject<Controle> }

function Pacote({ cores, animado, controle }: PropsPacote) {
  const inclinacao = useRef<Group>(null)
  const giro = useRef<Group>(null)
  const corpo = useMemo(geometriaDoCorpo, [])

  // papel kraft: um material só para corpo, solda, dobra e aba
  const papel = useMemo(() => {
    const { mapa, bump } = criarKraft(cores)
    return new MeshStandardMaterial({ map: mapa, bumpMap: bump, bumpScale: 1.2, roughness: 0.93, metalness: 0, envMapIntensity: 0.22 })
  }, [cores])
  useEffect(() => () => { papel.map?.dispose(); papel.bumpMap?.dispose(); papel.dispose() }, [papel])

  const [estampa, setEstampa] = useState<{ tinta: Texture; verniz: Texture } | null>(null)
  useEffect(() => {
    let vivo = true
    let tex: { tinta: Texture; verniz: Texture } | undefined
    const liberar = (t: typeof tex) => { t?.tinta.dispose(); t?.verniz.dispose() }
    criarEstampa().then(t => { tex = t; if (vivo) { setEstampa(t); controle.current.invalidar() } else liberar(t) })
    return () => { vivo = false; liberar(tex) }
  }, [controle])

  useFrame((_, delta) => {
    const ctl = controle.current
    const dt = Math.min(delta, 0.1)
    if (!ctl.arrastando) {
      // depois de soltar, a velocidade do arraste volta aos poucos para o giro normal: é a inércia
      const alvo = animado ? VELOCIDADE : 0
      ctl.velocidade += (alvo - ctl.velocidade) * (1 - Math.exp(-dt * INERCIA))
      ctl.angulo += ctl.velocidade * dt
    }
    giro.current!.rotation.y = ctl.angulo

    const k = 1 - Math.exp(-dt * 4)
    const g = inclinacao.current!
    g.rotation.y += (ctl.inclinacao.x * INCLINA.y - g.rotation.y) * k
    g.rotation.x += (ctl.inclinacao.y * INCLINA.x - g.rotation.x) * k
  })

  const { largura: W, altura: H } = PACOTE
  const topo = H / 2                     // y do topo do corpo, no espaço do corpo (centro em 0)
  const valvula = frente(0.42)
  // inclinação da aba (girando para a frente, por isso o sinal negativo): a ponta de baixo encosta na frente do corpo
  const yDobra = topo + 0.1
  const zPonta = frente(yDobra - ABA).z + 0.03
  const dobra = { y: yDobra, angulo: Math.atan2(zPonta - 0.05, ABA) }

  return (
    <group ref={inclinacao} position-y={CENTRO_Y}>
      <group ref={giro} position-y={-CENTRO_Y}>
        <group position-y={H / 2}>
          {/* corpo em papel kraft, com a estampa projetada na frente */}
          <mesh geometry={corpo} material={papel} castShadow receiveShadow>
            {estampa && (
              <>
                {/* verniz localizado: a silhueta do logo, em café brilhante. O reflexo da faixa de luz passa
                    por ela quando o pacote gira; o papel em volta continua fosco */}
                <Decal position={DECAL.posicao} scale={DECAL.escala}>
                  <meshPhysicalMaterial
                    map={estampa.verniz}
                    transparent
                    roughness={0.14}
                    clearcoat={1}
                    clearcoatRoughness={0.03}
                    envMapIntensity={2.6}
                    polygonOffset
                    polygonOffsetFactor={-2}
                  />
                </Decal>
                {/* tinta creme por cima, também envernizada */}
                <Decal position={DECAL.posicao} scale={DECAL.escala}>
                  <meshPhysicalMaterial
                    map={estampa.tinta}
                    transparent
                    roughness={0.3}
                    clearcoat={1}
                    clearcoatRoughness={0.05}
                    envMapIntensity={1.4}
                    polygonOffset
                    polygonOffsetFactor={-4}
                  />
                </Decal>
              </>
            )}
          </mesh>

          {/* topo: a solda sobe, faz a dobra (o rolo) e cai para a frente, deitada sobre a curva do corpo */}
          <mesh position={[0, topo + 0.03, 0]} material={papel} castShadow>
            <boxGeometry args={[W * 0.97, 0.1, 0.07]} />
          </mesh>
          <mesh position={[0, dobra.y, 0.01]} rotation-z={Math.PI / 2} material={papel} castShadow>
            <cylinderGeometry args={[0.045, 0.045, W * 0.97, 24]} />
          </mesh>
          <group position={[0, dobra.y, 0.05]} rotation-x={-dobra.angulo}>
            <mesh position={[0, -ABA / 2, 0]} material={papel} castShadow receiveShadow>
              <boxGeometry args={[W * 0.97, ABA, 0.035]} />
            </mesh>
          </group>

          {/* válvula redonda, encostada na curva da frente */}
          <group position={[0, 0.42, valvula.z]} rotation-x={valvula.inclinacao}>
            <mesh rotation-x={Math.PI / 2} position-z={0.008} castShadow>
              <cylinderGeometry args={[0.105, 0.105, 0.025, 40]} />
              <meshStandardMaterial color={cores.fg} roughness={0.45} envMapIntensity={0.6} />
            </mesh>
            <mesh position-z={0.022}>
              <torusGeometry args={[0.068, 0.009, 12, 40]} />
              <meshStandardMaterial color={cores['fg-muted']} roughness={0.4} envMapIntensity={0.6} />
            </mesh>
            <mesh rotation-x={Math.PI / 2} position-z={0.022}>
              <cylinderGeometry args={[0.022, 0.022, 0.01, 20]} />
              <meshStandardMaterial color={cores['fg-muted']} roughness={0.4} envMapIntensity={0.6} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}

/** Ambiente para os reflexos, montado na hora com painéis de luz (sem arquivo HDR). */
function Ambiente({ cores }: { cores: Record<Token, string> }) {
  return (
    <Environment resolution={256} frames={1}>
      {/* faixa alta e quente à esquerda: é o reflexo que passa pelo verniz do logo quando o pacote gira */}
      <Lightformer form="rect" position={[-4, 1.6, 2.5]} scale={[0.9, 7, 1]} intensity={6} color={cores.surface} />
      <Lightformer form="rect" position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[5, 5, 1]} intensity={0.7} color={cores.surface} />
      <Lightformer form="rect" position={[4.5, 1.2, 1]} scale={[1, 4, 1]} intensity={0.5} color={cores['bg-2']} />
    </Environment>
  )
}

export default function CenaPacote() {
  const cores = useMemo(lerTokens, [])
  const reduzido = useMedia('(prefers-reduced-motion: reduce)')
  const celular = useMedia('(max-width: 767px)')
  const mouse = useMedia('(pointer: fine)')
  const v = vista ?? 'padrao'
  const animado = !reduzido && !vista
  const cam = CAMERA[v]

  const quadro = useRef<HTMLDivElement>(null)
  const controle = useRef<Controle>(novoControle(GIRO_INICIAL[v]))
  // só em desenvolvimento: deixa o estado da interação visível no console e nos testes
  useEffect(() => { if (import.meta.env.DEV) (window as { __cena?: Controle }).__cena = controle.current }, [])
  const [visivel, setVisivel] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting))
    io.observe(quadro.current!)
    return () => io.disconnect()
  }, [])

  // desktop: o pacote inclina na direção do mouse, em qualquer ponto da página
  useEffect(() => {
    if (!animado || !mouse) return
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = quadro.current!.getBoundingClientRect()
      controle.current.inclinacao.x = limitar((e.clientX - (r.left + r.width / 2)) / (r.width * 0.9))
      controle.current.inclinacao.y = limitar((e.clientY - (r.top + r.height / 2)) / (r.height * 0.9))
    }
    addEventListener('pointermove', mover)
    return () => removeEventListener('pointermove', mover)
  }, [animado, mouse])

  // celular: inclinação do aparelho (giroscópio), relativa à posição em que a pessoa já segura o telefone
  const [giroscopio, setGiroscopio] = useState(false)
  useEffect(() => {
    if (!animado || mouse) return
    let base: number | null = null
    const orientar = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return
      base ??= e.beta
      controle.current.inclinacao.x = limitar(e.gamma / 25)
      controle.current.inclinacao.y = limitar((e.beta - base) / 25)
    }
    addEventListener('deviceorientation', orientar)
    return () => removeEventListener('deviceorientation', orientar)
  }, [animado, mouse, giroscopio])

  /** No iPhone o giroscópio só liga com permissão, pedida num toque. Pede no primeiro toque na cena. */
  const pedirGiroscopio = () => {
    const DOE = (globalThis as { DeviceOrientationEvent?: { requestPermission?: () => Promise<string> } }).DeviceOrientationEvent
    if (!animado || giroscopio || typeof DOE?.requestPermission !== 'function') return
    DOE.requestPermission().then(r => r === 'granted' && setGiroscopio(true)).catch(() => {})
  }

  // ---- arrastar para girar ----
  const ondePonteiro = (e: ReactPointerEvent) => {
    const r = quadro.current!.getBoundingClientRect()
    const p = controle.current.ponteiro
    p.x = ((e.clientX - r.left) / r.width) * 2 - 1
    p.y = -((e.clientY - r.top) / r.height) * 2 + 1
    p.ativo = true
  }
  const comecar = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const ctl = controle.current
    ctl.arrastando = true
    ctl.velocidade = 0
    ctl.ultimoX = e.clientX
    ctl.ultimoT = performance.now()
    e.currentTarget.setPointerCapture(e.pointerId)
    ondePonteiro(e)
    if (e.pointerType !== 'mouse') pedirGiroscopio()
    ctl.invalidar()
  }
  const mover = (e: ReactPointerEvent<HTMLDivElement>) => {
    ondePonteiro(e)
    const ctl = controle.current
    if (ctl.arrastando) {
      const agora = performance.now()
      const passo = ((e.clientX - ctl.ultimoX) / quadro.current!.clientWidth) * Math.PI * 1.4
      const dt = Math.max((agora - ctl.ultimoT) / 1000, 1 / 240)
      ctl.angulo += passo
      ctl.velocidade = ctl.velocidade * 0.5 + (passo / dt) * 0.5
      ctl.ultimoX = e.clientX
      ctl.ultimoT = agora
    }
    ctl.invalidar()
  }
  const soltar = (e: ReactPointerEvent<HTMLDivElement>) => {
    const ctl = controle.current
    if (ctl.arrastando) {
      ctl.arrastando = false
      const parado = performance.now() - ctl.ultimoT > 120   // segurou parado antes de soltar: sem embalo
      ctl.velocidade = reduzido || parado ? 0 : Math.max(-9, Math.min(9, ctl.velocidade))
    }
    if (e.pointerType !== 'mouse') ctl.ponteiro.ativo = false
    ctl.invalidar()
  }
  const sair = () => { controle.current.ponteiro.ativo = false; controle.current.invalidar() }

  return (
    <div
      ref={quadro}
      data-cena="pacote"
      role="img"
      aria-label="Pacote de café da Grão Austral em papel kraft cor de café, com o logo em creme envernizado, cercado de grãos de café. Arraste para girar."
      className="mascara-cena aspect-square w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onPointerDown={comecar}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={soltar}
      onPointerLeave={sair}
    >
      <Canvas
        flat
        shadows
        dpr={[1, 2]}
        frameloop={animado && visivel ? 'always' : 'demand'}
        camera={{ position: cam.pos, fov: 28, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: import.meta.env.DEV }}
      >
        <Camera alvo={cam.alvo} />
        <LigarControle controle={controle} />
        <SoftShadows size={40} samples={16} focus={0.5} />
        <Ambiente cores={cores} />

        <hemisphereLight args={[cores.surface, cores['bg-2'], 1.1]} />
        {/* luz principal quente, da esquerda, um pouco acima e à frente: é ela que faz a sombra */}
        <directionalLight
          position={[-3.6, 6.2, 3.6]}
          color={cores.bg}
          intensity={3.2}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0004}
          shadow-normalBias={0.02}
          shadow-camera-left={-3.5}
          shadow-camera-right={3.5}
          shadow-camera-top={3.5}
          shadow-camera-bottom={-3.5}
          shadow-camera-near={1}
          shadow-camera-far={16}
        />
        {/* contraluz fraca da direita, só para o lado escuro não virar preto */}
        <directionalLight position={[4, 2, -1.5]} color={cores['bg-2']} intensity={0.6} />

        <Pacote cores={cores} animado={animado} controle={controle} />
        <Graos quantos={celular ? 32 : 64} cores={cores} controle={controle} animado={animado} />

        {/* chão: o creme é o próprio fundo da página; o plano só recebe a sombra, em tom de café */}
        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[14, 14]} />
          <shadowMaterial color={cores.fg} opacity={0.3} transparent />
        </mesh>
      </Canvas>
    </div>
  )
}

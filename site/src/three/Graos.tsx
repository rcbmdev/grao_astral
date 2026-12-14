import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { Color, Euler, type InstancedMesh, Matrix4, Quaternion, Raycaster, Vector2, Vector3 } from 'three'
import type { Controle } from './controle'
import type { Roteiro } from './roteiro'
import { geometriaDoGrao, sortearOrbitas } from './formaGrao'
import type { Token } from './tokens'

// Grãos girando devagar em volta do pacote, todos num único InstancedMesh (uma chamada de desenho).
// Quando o mouse ou o dedo passa perto, o grão se afasta do raio do ponteiro e depois volta para a órbita.

const RAIO_AFASTA = 0.75     // distância do raio do ponteiro em que o grão começa a fugir
const FORCA = 0.8

type Props = { quantos: number; cores: Record<Token, string>; controle: React.RefObject<Controle>; animado: boolean; roteiro?: Roteiro }

const ALTURA_QUEDA = 5     // de quanto acima da órbita o grão cai no ato 1

export function Graos({ quantos, cores, controle, animado, roteiro }: Props) {
  const malha = useRef<InstancedMesh>(null)
  const geometria = useMemo(geometriaDoGrao, [])
  const orbitas = useMemo(() => sortearOrbitas(quantos), [quantos])
  const desvio = useMemo(() => orbitas.map(() => new Vector3()), [orbitas])

  // objetos reaproveitados a cada quadro (nada é criado dentro do useFrame)
  const tmp = useMemo(() => ({
    m: new Matrix4(), q: new Quaternion(), e: new Euler(), p: new Vector3(), s: new Vector3(),
    alvo: new Vector3(), perp: new Vector3(), ray: new Raycaster(), ndc: new Vector2(),
  }), [])

  // tom de cada grão: torras um pouco diferentes, sempre dos tokens
  useLayoutEffect(() => {
    const tons = [cores['fg-muted'], cores['fg-dim'], cores.fg]
    const c = new Color()
    orbitas.forEach((o, i) => {
      const k = o.tom < 0.45 ? 0 : o.tom < 0.85 ? 1 : 2
      malha.current!.setColorAt(i, c.set(tons[k]))
    })
    malha.current!.instanceColor!.needsUpdate = true
  }, [orbitas, cores])

  useFrame(({ clock, camera }, delta) => {
    const t = animado ? clock.elapsedTime : 0
    const dt = Math.min(delta, 0.1)
    const ctl = controle.current
    const { m, q, e, p, s, alvo, perp, ray, ndc } = tmp
    const usaPonteiro = ctl.ponteiro.ativo
    if (usaPonteiro) ray.setFromCamera(ndc.set(ctl.ponteiro.x, ctl.ponteiro.y), camera)
    const suave = 1 - Math.exp(-dt * 5)

    orbitas.forEach((o, i) => {
      const a = o.angulo + t * o.velocidade
      p.set(Math.cos(a) * o.raioX, o.altura + Math.sin(t * 0.6 + o.fase) * o.balanco, Math.sin(a) * o.raioZ)
      if (roteiro && roteiro.queda < 1) {
        // ato 1: cada grão cai com um atraso próprio e freia ao chegar (power3.out), sobre o pacote e em volta dele
        const atraso = o.fase / (Math.PI * 2)
        const k = Math.min(1, Math.max(0, roteiro.queda * 1.8 - atraso * 0.8))
        p.y += (1 - k) ** 3 * (ALTURA_QUEDA + atraso * 2)
      }

      alvo.set(0, 0, 0)
      if (usaPonteiro) {
        // distância do grão até o raio do ponteiro: grãos na frente e atrás do pacote reagem igual
        perp.copy(p).sub(ray.ray.origin)
        const ao_longo = perp.dot(ray.ray.direction)
        perp.addScaledVector(ray.ray.direction, -ao_longo)
        const d = perp.length()
        if (d < RAIO_AFASTA && d > 1e-4) alvo.copy(perp).multiplyScalar(((RAIO_AFASTA - d) / d) * FORCA)
      }
      desvio[i].lerp(alvo, suave)
      p.add(desvio[i])
      p.y = Math.max(p.y, 0.1)

      e.set(o.giro[0] + t * o.eixo[0], o.giro[1] + t * o.eixo[1], o.giro[2] + t * o.eixo[2])
      q.setFromEuler(e)
      s.setScalar(o.escala)
      malha.current!.setMatrixAt(i, m.compose(p, q, s))
    })
    malha.current!.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={malha} args={[geometria, undefined, quantos]} frustumCulled={false}>
      {/* sem sombra própria: grãos soltos no ar projetavam manchas no pacote e no chão */}
      <meshStandardMaterial vertexColors roughness={0.45} metalness={0} envMapIntensity={0.3} />
    </instancedMesh>
  )
}

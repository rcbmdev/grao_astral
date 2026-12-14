import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ComoFunciona } from './sections/ComoFunciona'
import { Empresas } from './sections/Empresas'
import { Inicio } from './sections/Inicio'
import { Numeros } from './sections/Numeros'
import { Perguntas } from './sections/Perguntas'
import { Planos } from './sections/Planos'
import { Valores } from './sections/Valores'

/** As 7 seções da página, na ordem. Sem 3D e sem animação por enquanto. */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Inicio />
        <ComoFunciona />
        <Valores />
        <Planos />
        <Empresas />
        <Numeros />
        <Perguntas />
      </main>
      <Footer />
    </>
  )
}

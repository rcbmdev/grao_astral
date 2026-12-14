import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Identidade visual: o MESMO arquivo do deck (cores, fontes e @font-face), importado sem cópia.
// Vem antes do index.css, que liga esses tokens ao tema do Tailwind.
import '../../deck/css/tokens.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

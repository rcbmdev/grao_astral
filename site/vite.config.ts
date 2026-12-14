import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, searchForWorkspaceRoot } from 'vite'

// A raiz do repositório: o site importa ../deck/css/tokens.css (e as fontes de ../deck/vendor/fonts)
// direto do deck, sem cópia. O servidor de dev precisa poder ler essa pasta.
const repoRoot = fileURLToPath(new URL('..', import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    fs: { allow: [searchForWorkspaceRoot(process.cwd()), repoRoot] },
  },
})

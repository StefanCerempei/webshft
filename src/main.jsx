import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, domAnimation } from 'motion/react'
// fonturile sunt găzduite pe site (nu de la Google): mai puține conexiuni, nimic care blochează afișarea
import './fonts.css'
import './index.css'
import App from './App.jsx'
import { registerWebMcpTools } from './webmcp.js'

// unelte WebMCP pentru agenții AI din browser (fără efect în browserele obișnuite)
registerWebMcpTools()

const root = document.getElementById('root')

createRoot(root).render(
  <StrictMode>
    {/* doar funcțiile de animație folosite pe site (bundle mai mic decât motion complet) */}
    <LazyMotion features={domAnimation}>
      <App page={root.dataset.page} />
    </LazyMotion>
  </StrictMode>,
)

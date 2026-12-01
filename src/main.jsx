import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { registerWebMcpTools } from './webmcp.js'

// unelte WebMCP pentru agenții AI din browser (fără efect în browserele obișnuite)
registerWebMcpTools()

const root = document.getElementById('root')

createRoot(root).render(
  <StrictMode>
    <App page={root.dataset.page} />
  </StrictMode>,
)

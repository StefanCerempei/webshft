import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import OfferApp from './OfferApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OfferApp />
  </StrictMode>,
)

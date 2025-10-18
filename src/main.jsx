import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import EnigmaApp from './enigmaApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EnigmaApp />
  </StrictMode>,
)

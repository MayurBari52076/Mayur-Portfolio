import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/fonts.css'
import './styles/variables.css'
import './styles/global.css'
import './styles/animations.css'
import './styles/responsive.css'
import App from './App.jsx'
import { activeFont } from './fonts.config.js'

document.documentElement.dataset.font = activeFont

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

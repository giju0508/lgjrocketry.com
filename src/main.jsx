import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { isKoreanPath } from './lib/locale'

const root = document.getElementById('root')
const ko = isKoreanPath(window.location.pathname)
document.documentElement.lang = ko ? 'ko' : 'en'
const app = (
  <StrictMode>
    <BrowserRouter basename={ko ? '/ko' : '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

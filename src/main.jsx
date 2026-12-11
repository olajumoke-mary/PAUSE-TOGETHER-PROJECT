import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { StoreProvider } from './lib/store.jsx'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/calm.css'

// The Figtree font for the calm look.
const font = document.createElement('link')
font.rel = 'stylesheet'
font.href = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap'
document.head.appendChild(font)

// First visit opens in light mode. Anyone can still switch to dark.
try { if (!localStorage.getItem('pause-together/v1')) localStorage.setItem('pause-together/v1', JSON.stringify({ theme: 'light' })) } catch (e) { /* private mode */ }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
)

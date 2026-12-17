import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// Ad links sometimes arrive as "/#roi-calculator?utm_source=..." (LinkedIn puts
// its tracking tags after the #). Move those tags back into the real query string
// so "#roi-calculator" is a clean section link and the page lands on it.
try {
  const { pathname, search, hash } = window.location
  const q = hash.indexOf('?')
  if (q > 0) {
    const params = new URLSearchParams(search)
    new URLSearchParams(hash.slice(q + 1)).forEach((v, k) => {
      if (!params.has(k)) params.set(k, v)
    })
    const qs = params.toString()
    window.history.replaceState(null, '', pathname + (qs ? '?' + qs : '') + hash.slice(0, q))
  }
} catch {
  // ignore
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App' 
import './styles/tailwind.css' // <--- ESTO DEBE APUNTAR A TU ARCHIVO DE TAILWIND

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
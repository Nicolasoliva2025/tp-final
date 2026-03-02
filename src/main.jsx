// Punto de entrada de la aplicación
// Acá se monta React en el DOM y se envuelve todo con el Provider del contexto

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChatProvider } from './context/ChatContext'
import { RouterApp } from './router/RouterApp'

// Estilos globales
import "./styles/main.css"

// ChatProvider envuelve todo para que cualquier componente pueda acceder al contexto
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChatProvider>
      <RouterApp />
    </ChatProvider>
  </StrictMode>,
)

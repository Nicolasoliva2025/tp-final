// Componente de protección de rutas
// Si el usuario no está logueado, lo redirige al login automáticamente

import { useContext } from "react"
import { ChatContext } from "../context/ChatContext"
import { Navigate } from "react-router-dom"

const RouteProtected = ({ children }) => {
  // Leemos el usuario logueado del contexto global
  const { loggedUser } = useContext(ChatContext)

  // Si no hay usuario logueado, mandamos al login
  // "replace" hace que no quede el historial de navegación para no poder volver atrás
  if (!loggedUser) {
    return <Navigate to="/login" replace />
  }

  // Si hay usuario, mostramos la ruta normalmente
  return children
}

export { RouteProtected }

// Vista principal de la aplicación
// Es la pantalla del chat: tiene el aside con los contactos y el panel de mensajes

import { Aside } from "../components/Aside"
import { Chat } from "../components/Chat"
import { useContext } from "react"
import { ChatContext } from "../context/ChatContext"

const Home = () => {
  const { selectedUser } = useContext(ChatContext)

  // Cuando hay un usuario seleccionado agregamos la clase "chat-open"
  // Eso se usa en el CSS para el comportamiento responsive en mobile
  return (
    <main className={`app ${selectedUser ? "chat-open" : ""}`}>
      <Aside />
      <Chat />
    </main>
  )
}

export { Home }

// Componente principal del chat
// Muestra los mensajes del contacto seleccionado y permite enviar nuevos

import { useState, useRef, useEffect, useContext } from "react"
import { ChatContext } from "../context/ChatContext.jsx"
import { useNavigate } from "react-router-dom"

const Chat = () => {
  // Texto que el usuario está escribiendo en el input
  const [text, setText] = useState("")

  // Ref para hacer scroll automático al último mensaje
  const chatBodyRef = useRef(null)

  // Traemos lo que necesitamos del contexto global
  const { selectedUser, logout, handleMessages, handleSelectedUserId, loggedUser } = useContext(ChatContext)

  const navigate = useNavigate()

  // Actualiza el texto mientras el usuario escribe
  const handleChangeText = (event) => {
    setText(event.target.value)
  }

  // Permite enviar el mensaje apretando Enter, no solo el botón
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendMessage()
    }
  }

  const sendMessage = () => {
    // No enviamos si el input está vacío
    if (text.trim().length === 0) {
      return
    }

    const currentTime = new Date()

    // Usamos el nombre del usuario logueado como autor del mensaje
    // Si por alguna razón no tiene nombre (registro viejo), usamos "Yo" como fallback
    const autorNombre = loggedUser?.firstName || loggedUser?.nombre || "Yo"

    const newMessage = {
      // El author se usa para saber si el mensaje va a la derecha (es mío) o izquierda
      author: autorNombre,
      time: currentTime.getHours() + ":" + String(currentTime.getMinutes()).padStart(2, "0"),
      text: text
    }

    // Mandamos el mensaje al contexto para que actualice el estado
    handleMessages(newMessage)
    setText("")
  }

  // Cierra sesión: borra el usuario del localStorage y manda al login
  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  // Cada vez que cambian los mensajes, hacemos scroll al final del chat
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight
    }
  }, [selectedUser?.messages])

  // Si no hay ningún contacto seleccionado mostramos un mensaje vacío
  if (!selectedUser) {
    return (
      <section className="chat-cont-empty">
        <p className="chat-empty">Seleccioná un contacto para empezar a chatear</p>
      </section>
    )
  }

  // Nombre del usuario logueado para comparar con el author de cada mensaje
  const miNombre = loggedUser?.firstName || loggedUser?.nombre || "Yo"

  return (
    <section className="chat">
      <header>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* Botón para volver a la lista de contactos (solo visible en mobile) */}
          <button className="btn-back-mobile" onClick={() => handleSelectedUserId(null)}>←</button>
          <div>
            <h2>{selectedUser.firstName} {selectedUser.lastName}</h2>
            <p>{selectedUser.address.country}</p>
          </div>
        </div>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </header>

      {/* Área de mensajes con scroll */}
      <div className="chat-body" ref={chatBodyRef}>
        {selectedUser.messages.map((message, index) => (
          // Usamos index como key porque los mensajes no tienen id propio
          <div
            key={index}
            className={`message ${message.author === miNombre ? "me" : "received"}`}
          >
            {/* Mostramos el nombre solo en mensajes recibidos */}
            {message.author !== miNombre && (
              <p className="message-author">{message.author}</p>
            )}
            <p>{message.text}</p>
            <p className="timestamp">{message.time}</p>
          </div>
        ))}
      </div>

      {/* Input para escribir y enviar mensajes */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Escribí un mensaje..."
          onChange={handleChangeText}
          onKeyDown={handleKeyDown}
          value={text}
        />
        <button onClick={sendMessage}>Enviar</button>
      </div>
    </section>
  )
}

export { Chat }

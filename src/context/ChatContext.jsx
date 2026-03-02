// Context global de la aplicación
// Acá vive todo el estado compartido: usuarios, chat seleccionado, usuario logueado

import { createContext, useState } from "react"
import { users as mockUsers } from "../services/mockApi"

// Creamos el contexto vacío, después lo llenamos en el Provider
const ChatContext = createContext()

const ChatProvider = ({ children }) => {
  // Lista de usuarios/contactos del chat (viene del mockApi)
  const [users, setUsers] = useState(mockUsers)

  // ID del contacto que está abierto en el chat ahora mismo
  const [selectedUserId, setSelectedUserId] = useState(null)

  // Usuario logueado — si hay algo en localStorage lo usa, sino null
  // Esto hace que la sesión persista aunque recargues la página
  const [loggedUser, setLoggedUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  )

  // Guarda el usuario en el estado y en localStorage para que persista
  const handleUser = (user) => {
    setLoggedUser(user)
    localStorage.setItem("user", JSON.stringify(user))
  }

  // Cambia qué contacto está seleccionado en el aside
  const handleSelectedUserId = (id) => {
    setSelectedUserId(id)
  }

  // Verifica si el email y contraseña coinciden con algún usuario del mock
  // Si son correctos devuelve el objeto usuario completo, si no devuelve false
  const login = (userData) => {
    const foundUser = mockUsers.find(user => user.email === userData.email)

    if (!foundUser) {
      return false
    }

    if (foundUser.password === userData.password) {
      return foundUser
    }

    return false
  }

  // Borra el usuario del localStorage y limpia el estado (cierra sesión)
  const logout = () => {
    localStorage.removeItem("user")
    setLoggedUser(null)
  }

  // Agrega un nuevo mensaje a la conversación del contacto seleccionado
  const handleMessages = (newMessage) => {
    setUsers((prevValue) =>
      prevValue.map((user) =>
        user.id === selectedUserId
          ? {
              ...user,
              messages: [...user.messages, newMessage],
            }
          : user
      )
    )
  }

  // El contacto actualmente abierto (objeto completo, no solo el id)
  const selectedUser = users.find((user) => user.id === selectedUserId)

  return (
    <ChatContext.Provider
      value={{
        users,
        handleSelectedUserId,
        login,
        logout,
        handleUser,
        loggedUser,
        handleMessages,
        selectedUser,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export { ChatContext, ChatProvider }

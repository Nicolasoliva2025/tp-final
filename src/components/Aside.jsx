// Componente del panel lateral izquierdo
// Muestra la lista de contactos y tiene un buscador para filtrarlos

import { useContext, useState } from "react"
import { ChatContext } from "../context/ChatContext"

const Aside = () => {
  // Estado local del buscador
  const [search, setSearch] = useState("")

  // Traemos los usuarios y la función para seleccionar uno del contexto
  const { users, handleSelectedUserId, loggedUser } = useContext(ChatContext)

  // Actualiza el texto de búsqueda al escribir
  const handleChange = (event) => {
    setSearch(event.target.value)
  }

  // Filtramos los contactos que coincidan con lo que se está buscando
  // La búsqueda es case-insensitive (no importa mayúsculas/minúsculas)
  const filteredUsers = users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`
    return fullName.toLowerCase().includes(search.toLowerCase())
  })

  // Cuando se hace click en un contacto, se lo selecciona en el contexto
  const handleClick = (id) => {
    handleSelectedUserId(id)
  }

  return (
    <aside>
      <h1>Chat UTN</h1>

      {/* Mostramos el nombre del usuario logueado arriba del buscador */}
      {loggedUser && (
        <p className="aside-logged-user">
          Hola, {loggedUser.firstName || loggedUser.nombre} 👋
        </p>
      )}

      <input
        className="search"
        type="search"
        placeholder="Buscar contactos..."
        onChange={handleChange}
      />

      {/* Mensaje si no hay resultados en la búsqueda */}
      {filteredUsers.length === 0 && (
        <p className="not-found-text">No se encontraron contactos</p>
      )}

      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id} onClick={() => handleClick(user.id)}>
            <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
            <div>
              {user.firstName} {user.lastName}
              <small>{user.address.country}</small>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export { Aside }

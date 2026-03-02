// Vista de registro de usuario
// Tiene el formulario con validaciones del lado del cliente
// Al registrarse guarda el usuario en el contexto y redirige al home

import { useState, useContext } from "react"
import { ChatContext } from "../context/ChatContext"
import { useNavigate } from "react-router-dom"

const Registro = () => {
  // Estado local para cada campo del formulario
  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  // Objeto con los errores de validación (uno por campo)
  const [errores, setErrores] = useState({})

  const { handleUser } = useContext(ChatContext)
  const navigate = useNavigate()

  // Valida todos los campos y devuelve un objeto con los errores encontrados
  // Si el objeto está vacío, significa que todo está bien
  const validar = () => {
    const nuevosErrores = {}

    // Validaciones del nombre
    if (!nombre) {
      nuevosErrores.nombre = "El nombre es obligatorio"
    } else if (nombre.length < 3) {
      nuevosErrores.nombre = "El nombre debe tener al menos 3 caracteres"
    }

    // Validaciones del email (formato con regex básico)
    if (!email) {
      nuevosErrores.email = "El email es obligatorio"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nuevosErrores.email = "El formato del email no es válido"
    }

    // Validaciones de la contraseña
    if (!password) {
      nuevosErrores.password = "La contraseña es obligatoria"
    } else if (password.length < 6) {
      nuevosErrores.password = "La contraseña debe tener al menos 6 caracteres"
    }

    return nuevosErrores
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const erroresValidacion = validar()

    // Si hay errores los mostramos y no continuamos
    if (Object.keys(erroresValidacion).length > 0) {
      setErrores(erroresValidacion)
      return
    }

    // Guardamos el usuario nuevo en el contexto (y en localStorage)
    // Lo armamos con firstName para que sea compatible con el formato del mockApi
    const nuevoUsuario = { firstName: nombre, nombre, email, password }
    handleUser(nuevoUsuario)
    navigate("/")
  }

  return (
    <section>
      <h2 className="title-login">Crear una cuenta</h2>
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        {/* Mostramos el error debajo del campo si existe */}
        {errores.nombre && <p className="error-form">{errores.nombre}</p>}

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errores.email && <p className="error-form">{errores.email}</p>}

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errores.password && <p className="error-form">{errores.password}</p>}

        <button type="submit">Registrarse</button>
      </form>
      <p style={{ textAlign: "center", marginTop: "10px", fontSize: "14px" }}>
        ¿Ya tenés cuenta? <a href="/login">Iniciá sesión</a>
      </p>
    </section>
  )
}

export { Registro }

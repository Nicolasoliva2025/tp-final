// Vista de login
// Maneja el formulario de inicio de sesión y redirige al home si las credenciales son correctas

import { useContext, useState } from "react"
import { ChatContext } from "../context/ChatContext"
import { useNavigate } from "react-router-dom"

const Login = () => {
  // Estado local del formulario
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)

  // Traemos login y handleUser del contexto global
  const { login, handleUser } = useContext(ChatContext)

  const navigate = useNavigate()

  const handleChangeEmail = (e) => {
    setEmail(e.target.value)
  }

  const handleChangePassword = (e) => {
    setPassword(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)

    // login() devuelve el objeto usuario si las credenciales son correctas, o false
    const foundUser = login({ email, password })

    if (!foundUser) {
      setError(true)
      return
    }

    // Guardamos el usuario encontrado (con su nombre incluido) en el contexto
    handleUser(foundUser)
    navigate("/")
  }

  return (
    <section>
      <h2 className="title-login">Bienvenido, inicia sesión</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Correo electrónico"
          onChange={handleChangeEmail}
        />
        <input
          type="password"
          placeholder="Contraseña"
          onChange={handleChangePassword}
        />
        <button>Ingresar</button>
        {error && <p className="error-form">Email o contraseña incorrectos</p>}
      </form>
      <p style={{ textAlign: "center", marginTop: "10px", fontSize: "14px" }}>
        ¿No tenés cuenta? <a href="/registro">Registrate</a>
      </p>
      <p style={{ textAlign: "center", marginTop: "6px", fontSize: "13px" }}>
        <a href="/acerca">Ver documentación del proyecto</a>
      </p>
    </section>
  )
}

export { Login }

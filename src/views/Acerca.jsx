import { Link } from "react-router-dom"

const Acerca = () => {
  return (
    <div className="cont-acerca">
      <div className="acerca-content">
        <h1>Acerca del proyecto</h1>
        <p className="acerca-subtitle">Chat UTN – Trabajo Práctico Final</p>

        <div className="acerca-section">
          <h2>¿De qué trata?</h2>
          <p>
            Esta aplicación es un chat frontend hecho con React. Permite iniciar sesión,
            ver una lista de contactos, y chatear con ellos. Los mensajes se guardan en el
            estado de la app usando Context API. Es un proyecto de práctica para el curso
            de Desarrollo Web Frontend de la UTN.
          </p>
        </div>

        <div className="acerca-section">
          <h2>Partes principales</h2>
          <ul className="acerca-list">
            <li>Login – formulario para iniciar sesión</li>
            <li>Registro – formulario para crear una cuenta nueva</li>
            <li>Home – pantalla principal con el aside de contactos y el chat</li>
            <li>Aside – lista de contactos con buscador</li>
            <li>Chat – mensajes y envío de texto</li>
            <li>Acerca – esta página</li>
          </ul>
        </div>

        <div className="acerca-section">
          <h2>Tecnologías usadas</h2>
          <ul className="acerca-list">
            <li>React</li>
            <li>React Router DOM</li>
            <li>Context API</li>
            <li>localStorage (para persistencia)</li>
            <li>Vite</li>
            <li>CSS plano</li>
          </ul>
        </div>

        <div className="acerca-section">
          <h2>Decisiones que tomé</h2>
          <p>
            Decidí meter todo el estado global en un solo contexto (ChatContext) porque era lo
            más simple y no quería complicarme con múltiples providers. También usé localStorage
            directo en el contexto para que la sesión persista al recargar la página, en vez
            de hacerlo con un custom hook aparte.
          </p>
          <p style={{ marginTop: "10px" }}>
            Para las validaciones del registro las hice a mano con una función en el componente
            mismo, no usé ninguna librería como Formik o react-hook-form porque todavía no las
            vimos en el curso.
          </p>
        </div>

        <div className="acerca-section">
          <h2>Observaciones</h2>
          <p>
            El proyecto usa datos mockeados (mockApi.js) en vez de una API real. Los mensajes
            se pierden al recargar la página porque están en el estado de React y no en localStorage.
            Podría mejorarse en el futuro.
          </p>
        </div>

        <div className="acerca-section">
          <h2>Dificultades</h2>
          <p>
            Me costó entender cómo manejar la persistencia con localStorage dentro del Context.
            Estuve un rato hasta darme cuenta de que había que leer el valor con JSON.parse al
            inicializar el estado. También tuve algún problema con las rutas en el deploy de Vercel,
            que se resolvió agregando el vercel.json con la configuración de rewrites.
          </p>
        </div>

        <Link to="/login" className="acerca-back">Ir al login</Link>
      </div>
    </div>
  )
}

export { Acerca }

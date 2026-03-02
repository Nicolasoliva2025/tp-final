// Archivo de rutas de la aplicación
// Define qué componente se muestra en cada URL

import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Home } from "../views/Home"
import { NotFound } from "../views/NotFound"
import { Login } from "../views/Login"
import { Registro } from "../views/Registro"
import { Acerca } from "../views/Acerca"
import { RouteProtected } from "../components/RouteProtected"

const RouterApp = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta principal — protegida, solo accesible si estás logueado */}
        <Route path="/" element={<RouteProtected><Home /></RouteProtected>} />

        {/* Rutas públicas — accesibles sin login */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/acerca" element={<Acerca />} />

        {/* Catch-all: cualquier ruta que no exista muestra el 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export { RouterApp }

# Chat UTN – TP Final Frontend

Aplicación de chat desarrollada en React como trabajo práctico final del curso de Desarrollo Web Frontend de la UTN.

## Descripción

Es una app de mensajería que permite registrarse, iniciar sesión y chatear con una lista de contactos. Los datos de usuarios son mockeados y la sesión se mantiene usando localStorage.

## Tecnologías

- React
- React Router DOM
- Context API
- localStorage
- Vite
- CSS plano

## Cómo ejecutar el proyecto localmente

1. Clonar el repositorio:

```bash
git clone https://github.com/utn-courses/tp-final-999200928
cd tp-final-999200928
```

2. Instalar dependencias:

```bash
npm install
```

3. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

4. Abrir en el navegador: `http://localhost:5173`

## Deploy

El proyecto está deployado en Vercel. Para hacer un nuevo deploy:

1. Subir los cambios a GitHub
2. Vercel detecta los cambios automáticamente y hace el deploy

El archivo `vercel.json` ya tiene la configuración necesaria para que funcionen las rutas en producción.

## Estructura del proyecto

```
src/
  components/
    Aside.jsx           → lista lateral de contactos
    Chat.jsx            → área de mensajes
    RouteProtected.jsx  → protección de rutas privadas
  context/
    ChatContext.jsx     → estado global (usuario, mensajes, etc.)
  router/
    RouterApp.jsx       → definición de rutas
  services/
    mockApi.js          → datos mockeados de usuarios
  styles/
    main.css            → estilos globales
  views/
    Home.jsx            → pantalla principal del chat
    Login.jsx           → formulario de login
    Registro.jsx        → formulario de registro con validaciones
    Acerca.jsx          → página pública de documentación
    NotFound.jsx        → página 404
  main.jsx              → punto de entrada
```

## Rutas

| Ruta | Descripción | Requiere login |
|------|-------------|----------------|
| `/` | App principal (chat) | Sí |
| `/login` | Inicio de sesión | No |
| `/registro` | Registro de usuario | No |
| `/acerca` | Documentación | No |

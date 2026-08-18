# UserApp - Frontend

Aplicación React para consumir los servicios del backend UserApp (Spring Boot).

## Requisitos

- Node.js 18+
- Backend corriendo en `http://localhost:8080`

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La app estará en `http://localhost:5173`. Las peticiones a `/api` se redirigen al backend mediante proxy de Vite.

## Credenciales de prueba (admin)

- **Usuario:** Admin
- **Contraseña:** Pass_987

## Estructura del proyecto

```
src/
├── api/           # Servicios HTTP (auth, users)
├── components/    # Componentes reutilizables (UI y layout)
├── config/        # Configuración (URL base de la API)
├── context/       # Contexto de autenticación (AuthContext)
├── hooks/         # Hooks personalizados (useAuth)
├── pages/         # Páginas: Login, Register, Dashboard
├── routes/        # Enrutamiento y rutas protegidas
├── styles/        # Estilos globales
└── utils/         # Utilidades (storage, manejo de errores)
```

## Variables de entorno

Opcionalmente puedes definir:

```
VITE_API_BASE_URL=http://localhost:8080/api
```

Si no se define, se usa `/api` (proxy en desarrollo).

# TechTrend - Sistema de Autenticación

Sistema de login moderno con Tailwind CSS que se conecta a una API REST para autenticación de usuarios.

## 🚀 Características

- **Autenticación por API**: Conecta con `localhost:8080/api/v1/auth/login`
- **Gestión de roles**: CLIENT y ADMIN con redirecciones automáticas
- **Diseño moderno**: Interfaz responsive con Tailwind CSS
- **Protección de rutas**: Guard de autenticación
- **Interceptor HTTP**: Manejo automático de tokens
- **Persistencia de sesión**: localStorage para mantener la sesión

## 📋 Requisitos

- Node.js (versión 16 o superior)
- Angular CLI
- API REST ejecutándose en `localhost:8080`

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd AS231-Autentication
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar la API**
Asegúrate de que tu API esté ejecutándose en `localhost:8080` con el endpoint:
```
POST http://localhost:8080/api/v1/auth/login
```

## 🔧 Configuración de la API

### Endpoint de Login
```
POST http://localhost:8080/api/v1/auth/login
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

### Respuesta Esperada
```json
{
  "success": true,
  "message": "Login exitoso",
  "user": {
    "id": "1",
    "email": "usuario@ejemplo.com",
    "role": "CLIENT"
  },
  "token": "jwt-token-aquí"
}
```

### Códigos de Error
- `401`: Credenciales incorrectas
- `404`: Usuario no encontrado
- `500`: Error del servidor

## 🚀 Ejecutar la Aplicación

```bash
ng serve --open
```

La aplicación estará disponible en `http://localhost:4200`

## 📱 Uso

1. **Acceso**: Navega a `http://localhost:4200`
2. **Login**: Ingresa tus credenciales
3. **Redirección automática**:
   - **CLIENT** → Dashboard de compras (`/client`)
   - **ADMIN** → Panel de administración (`/admin`)

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── login/                 # Componente de login
│   │   ├── client-dashboard/      # Dashboard de cliente
│   │   └── admin-dashboard/       # Dashboard de administrador
│   ├── services/
│   │   ├── auth.service.ts        # Servicio de autenticación
│   │   └── api-status.service.ts  # Verificación de API
│   ├── guards/
│   │   └── auth.guard.ts          # Guard de protección
│   ├── interceptors/
│   │   └── auth.interceptor.ts    # Interceptor HTTP
│   └── app.module.ts              # Módulo principal
├── environments/
│   └── environment.ts             # Configuración de API
└── styles.css                     # Estilos globales con Tailwind
```

## 🔐 Seguridad

- **Tokens JWT**: Manejo automático de tokens de autenticación
- **Interceptor HTTP**: Agrega automáticamente el token a todas las peticiones
- **Logout automático**: En caso de token expirado o inválido
- **Protección de rutas**: Solo usuarios autenticados pueden acceder

## 🎨 Personalización

### Colores
Los colores se pueden personalizar en `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#3b82f6', // Azul principal
    600: '#2563eb', // Azul hover
  },
  secondary: {
    500: '#eab308', // Amarillo
  }
}
```

### API Endpoints
Modifica `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/v1',
  authEndpoint: 'http://localhost:8080/api/v1/auth/login'
};
```

## 🐛 Solución de Problemas

### API no conectada
- Verifica que tu API esté ejecutándose en `localhost:8080`
- Revisa la consola del navegador para errores de CORS
- Asegúrate de que el endpoint `/api/v1/auth/login` esté disponible

### Errores de CORS
Si tienes problemas de CORS, agrega estos headers a tu API:
```
Access-Control-Allow-Origin: http://localhost:4200
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### Token expirado
El sistema automáticamente:
- Detecta tokens expirados (401)
- Hace logout automático
- Redirige al login

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

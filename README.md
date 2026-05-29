<img width="1858" height="817" alt="image" src="https://github.com/user-attachments/assets/5c41fc35-3481-412e-9b12-a17180458823" />

# Windbnb - Módulo de Autenticación

Proyecto colaborativo para implementar un sistema completo de autenticación (login y registro de usuarios) utilizando Node.js, Express, JWT, y frontend integrado.

## 📦 Módulo de Autenticación (Login y Registro)

Este módulo permite a los usuarios registrarse en la plataforma Windbnb e iniciar sesión de forma segura mediante autenticación con tokens JWT (JSON Web Tokens).

### 🚀 Características Implementadas

- **Registro de usuarios:** Creación de nuevas cuentas con email y contraseña.
- **Inicio de sesión:** Autenticación de credenciales y generación de token JWT.
- **Protección de rutas:** Middleware que valida el token en peticiones a rutas privadas.
- **Encriptación de contraseñas:** Uso de `bcryptjs` para almacenar contraseñas hasheadas en la base de datos (simulación con array).
- **Persistencia de sesión en frontend:** Almacenamiento del token en `localStorage` para mantener la sesión activa.
- **Cierre de sesión:** Eliminación del token del almacenamiento local.
- **Peticiones autenticadas:** Envío automático del token en los headers de las peticiones `fetch`.

## 👥 Equipo de Desarrollo y Roles

El proyecto se gestiona de forma colaborativa mediante un tablero ágil en GitHub. A continuación, se detallan los integrantes del equipo encargados del desarrollo, revisión y administración del repositorio:

| Colaborador | Usuario de GitHub | Rol en el Proyecto | Permisos |
| :--- | :--- | :--- | :--- |
| **Juan** | [@juanlarigac-star](https://github.com/juanlarigac-star) | Administrador / Project Manager | `Admin` |
| **Elder Vega** | [@eldervegaortiz](https://github.com/eldervegaortiz) | Desarrollador (Backend/Frontend) | `Write` |
| **Esteban** | [@esteban141312-ship-it](https://github.com/esteban141312-ship-it) | Desarrollador (Backend/Frontend) | `Write` |
| **Rey Sebastian** | [@reysebastian09diaz-netizen](https://github.com/reysebastian09diaz-netizen) | Desarrollador (Backend/Frontend) | `Write` |

### 🛠️ Gestión de Permisos

* **Admin:** Control total sobre la configuración del repositorio, gestión de ramas protegidas y asignación de accesos al equipo.
* **Write (Escritura):** Capacidad activa para crear ramas (`branches`), subir cambios (`push`), abrir y cerrar `issues`, y gestionar Pull Requests.

### 🛠️ Tecnologías Utilizadas

| Tecnología | Propósito |
| :--- | :--- |
| **Node.js / Express** | Backend y API REST |
| **jsonwebtoken (JWT)** | Generación y verificación de tokens |
| **bcryptjs** | Encriptación de contraseñas |
| **JavaScript (Frontend)** | Consumo de API, manejo de localStorage |
| **Git / GitHub** | Control de versiones y colaboración |

### 📂 Estructura del Código (Backend)

- `controllers/authController.js` → Lógica de registro y login.
- `routes/authRoutes.js` → Definición de endpoints públicos (`/register`, `/login`).
- `middleware/auth.js` → Middleware para verificar token en rutas protegidas.
- `app.js` / `server.js` → Configuración principal del servidor.

### 📂 Estructura del Código (Frontend)

- `frontend/js/login.js` → Manejo del formulario de login, guardado del token.
- `frontend/js/register.js` → Manejo del formulario de registro.
- `frontend/js/dashboard.js` → Ejemplo de petición a ruta protegida.
- `frontend/js/api.js` → Centralización de peticiones con token.
- `frontend/login.html`, `register.html`, `dashboard.html` → Interfaces visuales.

### 🔐 Endpoints de la API

| Método | Endpoint | Descripción | Protección |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Registrar un nuevo usuario | Pública |
| `POST` | `/api/auth/login` | Iniciar sesión y recibir token | Pública |
| `GET` | `/api/dashboard` | Ejemplo de ruta protegida | Requiere token (header `x-token`) |

### 🧪 Ejemplo de Petición al Login

```json
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@windbnb.com",
  "password": "admin123"
}

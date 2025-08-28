# Sistema de Login - Krakedev

Este proyecto implementa un sistema de autenticación con arquitectura monolítica usando Node.js, Express, TypeScript y Prisma.

## 🚀 Características

- ✅ Login con email y contraseña
- ✅ Autenticación JWT
- ✅ Interfaz web moderna y responsive
- ✅ Integración con base de datos PostgreSQL
- ✅ Arquitectura monolítica

## 📋 Requisitos Previos

- Node.js (versión 16 o superior)
- PostgreSQL
- npm o yarn

## 🔧 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd PruebaProyecto
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:
   ```env
   # Configuración de la base de datos PostgreSQL
   DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/nombre_base_datos"
   
   # Configuración del servidor
   PORT=4000
   
   # Clave secreta para JWT
   JWT_SECRET="tu_clave_secreta_muy_segura_aqui"
   
   # Entorno de desarrollo
   NODE_ENV=development
   ```

4. **Configurar la base de datos**
   ```bash
   # Generar el cliente de Prisma
   npx prisma generate
   
   # Ejecutar las migraciones
   npx prisma migrate dev
   ```

5. **Insertar datos de prueba**
   
   Puedes usar el siguiente comando para abrir Prisma Studio y agregar usuarios manualmente:
   ```bash
   npx prisma studio
   ```

       O ejecutar un script SQL para insertar usuarios de prueba:
    ```sql
    INSERT INTO users (usu_name, usu_email, usu_password, role_id) VALUES
    ('admin_user', 'admin@krakedev.com', 'admin123', 1),
    ('secretario_user', 'secretario@krakedev.com', 'secretario123', 2),
    ('lider_tecnico_user', 'lider.tecnico@krakedev.com', 'lider123', 3),
    ('commercial_manager_user', 'commercial.manager@krakedev.com', 'manager123', 4);
    ```

6. **Verificar roles y usuarios** (opcional):
   ```bash
   node scripts/check-roles.js
   ```

## 🏃‍♂️ Ejecutar el Proyecto

### Modo Desarrollo
```bash
npm run dev
```

### Modo Producción
```bash
npm run build
npm start
```

## 🌐 Acceso a la Aplicación

Una vez que el servidor esté corriendo, puedes acceder a:

- **Página de Login**: http://localhost:4000
- **API de Login**: http://localhost:4000/api/auth/login

## 📝 Uso

1. Abre tu navegador y ve a `http://localhost:4000`
2. Ingresa las credenciales de un usuario válido
3. Al hacer login exitoso, serás redirigido según tu rol:
   - **Secretario**: `registrar_cliente.html` - Gestión de clientes
   - **Otros roles**: `dashboard.html` - Dashboard general
4. En cada pantalla podrás ver el mensaje de éxito y el token JWT

## 🔐 Endpoints de la API

### POST /api/auth/login
Autentica un usuario y devuelve un token JWT.

**Body:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña"
}
```

**Respuesta exitosa:**
```json
{
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 🛠️ Estructura del Proyecto

```
├── src/
│   ├── controllers/     # Controladores de la API
│   ├── middlewares/     # Middlewares de Express
│   ├── models/          # Modelos de datos
│   ├── routes/          # Rutas de la API
│   ├── utils/           # Utilidades (JWT, etc.)
│   └── index.ts         # Punto de entrada del servidor
├── prisma/
│   └── schema.prisma    # Esquema de la base de datos
├── login.html           # Página de login
├── dashboard.html       # Dashboard después del login
└── package.json
```

## 🔧 Tecnologías Utilizadas

- **Backend**: Node.js, Express, TypeScript
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Autenticación**: JWT (JSON Web Tokens)
- **Frontend**: HTML, CSS, JavaScript vanilla
- **Herramientas**: ESLint, Prettier

## 📞 Soporte

Si tienes alguna pregunta o problema, por favor crea un issue en el repositorio.

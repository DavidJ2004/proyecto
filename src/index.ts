import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import clientRoutes from "./routes/client.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

// Cargar variables de entorno
dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

// 🍪 Configurar cookie-parser para manejar cookies HttpOnly
app.use(cookieParser());

// Servir archivos estáticos desde la raíz del proyecto
app.use(express.static(path.join(__dirname, '..')));

// rutas de la API
app.use("/api/auth", authRoutes);
app.use("/api", clientRoutes);

// Ruta para servir el login.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'login.html'));
});

// Ruta para servir registrar_cliente.html
app.get('/registrar_cliente', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'registrar_cliente.html'));
});

// Ruta para servir dashboard.html
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'dashboard.html'));
});

// Middleware de manejo de errores (debe ir al final)
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));

import { Router } from "express";
import { login, me, logout } from "../controllers/auth.controllers.js";
import { authenticateToken } from "../middlewares/auth.middlewares.js";
import { authorizePermission } from "../middlewares/permission.middleware.js";

const router = Router();

// login público
router.post("/login", login);

// logout - requiere autenticación
router.post("/logout", authenticateToken, logout);

// ruta protegida: obtener perfil del usuario logueado (basado en JWT)
router.get("/me", authenticateToken, me);

// ruta protegida: verificar permiso específico
router.get(
  "/check-permission/:perm",
  authenticateToken,
  async (req, res, next) => {
    const { perm } = req.params;
    // usamos el middleware de autorización dinámico
    return authorizePermission(perm)(req, res, next);
  },
  (req, res) => {
    res.json({ message: `Tienes permiso: ${req.params.perm}` });
  }
);

export default router;

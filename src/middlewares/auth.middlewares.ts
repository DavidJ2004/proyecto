import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
  id: number;
  role: number;
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  // 🍪 Intentar obtener token desde cookie HttpOnly (prioridad)
  let token = req.cookies?.authToken;
  
  // 🔑 Si no hay cookie, intentar desde Authorization header (para compatibilidad)
  if (!token) {
    const authHeader = req.headers["authorization"];
    token = authHeader && authHeader.split(" ")[1]; // "Bearer TOKEN"
  }

  if (!token) {
    return res.status(401).json({ 
      message: "Token requerido",
      error: "No se encontró token de autenticación"
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey") as JwtPayload;
    (req as any).user = decoded; // guardamos datos del usuario en la request
    next();
  } catch (err) {
    console.error("Error verificando token:", err);
    return res.status(403).json({ 
      message: "Token inválido o expirado",
      error: "El token de autenticación no es válido"
    });
  }
};

// import { Request, Response } from "express";
// import bcrypt from "bcrypt";
// import { findUserByEmail } from "../models/User.js";
// import { generateToken } from "../utils/jwt.js";

// export const login = async (req: Request, res: Response) => {
//   const { email, password } = req.body;

//   try {
//     const user = await findUserByEmail(email);
//     if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

//     const isMatch = await bcrypt.compare(password, user.usu_password);
//     if (!isMatch) return res.status(401).json({ message: "Credenciales inválidas" });

//     // payload con rol y permisos básicos
//     const token = generateToken({ id: user.usu_id, role: user.role_id });

//     res.json({
//       message: "Login exitoso",
//       token,
//     });
//   } catch (err) {
//     res.status(500).json({ error: "Error en el servidor" });
//   }
// };

import { Request, Response } from "express";
import { findUserByEmail } from "../models/User.js";
import { generateToken } from "../utils/jwt.js";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    // Validar que se proporcionen email y password
    if (!email || !password) {
      return res.status(400).json({ 
        error: "Email y password son requeridos" 
      });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(404).json({ 
        error: "Usuario no encontrado" 
      });
    }

    // 🔑 comparación literal
    if (password !== user.usu_password) {
      return res.status(401).json({ 
        error: "Credenciales inválidas" 
      });
    }

    // payload con rol y permisos básicos
    const token = generateToken({ id: user.usu_id, role: user.role_id });

    // Configurar cookie HttpOnly para mayor seguridad
    res.cookie('authToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 24 horas
    });

    res.json({
      message: "Login exitoso",
      user: {
        id: user.usu_id,
        role: user.role_id,
        email: user.usu_email
      }
    });
  } catch (err) {
    console.error("Error en login:", err);
    res.status(500).json({ 
      error: "Error en el servidor",
      details: process.env.NODE_ENV === 'development' ? (err as Error).message : undefined
    });
  }
};

// Devuelve información básica del usuario autenticado a partir del JWT
// No expone datos sensibles; usa únicamente el payload del token
export const me = async (req: Request, res: Response) => {
  try {
    const userFromToken = (req as any).user as { id: number; role: number } | undefined;
    if (!userFromToken) {
      return res.status(401).json({ error: "No autenticado" });
    }

    // Responder con datos mínimos. Si necesitas más campos, consulta DB aquí.
    return res.json({
      id: userFromToken.id,
      role: userFromToken.role,
    });
  } catch (err) {
    return res.status(500).json({ error: "Error en el servidor" });
  }
};

// Logout - Limpiar cookie de autenticación
export const logout = async (req: Request, res: Response) => {
  try {
    // Limpiar la cookie de autenticación
    res.clearCookie('authToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/'
    });

    res.json({
      message: "Logout exitoso"
    });
  } catch (err) {
    console.error("Error en logout:", err);
    res.status(500).json({ 
      error: "Error en el servidor",
      details: process.env.NODE_ENV === 'development' ? (err as Error).message : undefined
    });
  }
};

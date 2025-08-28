import { Request, Response, NextFunction } from "express";
import prisma from "../config/db.js"; // instancia única de PrismaClient

export const authorizePermission = (permissionName: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user; // del middleware authenticateToken
    if (!user)
      return res.status(401).json({ message: "Usuario no autenticado" });

    try {
      // Traemos el rol del usuario con sus permisos
      const roleWithPermissions = await prisma.roles.findUnique({
        where: { role_id: user.role }, // suponiendo que guardaste role_id en el token
        include: {
          role_permissions: {
            include: {
              permissions: true, // accedemos a la tabla Permission
            },
          },
        },
      });

      if (!roleWithPermissions) {
        return res.status(403).json({ message: "Rol no encontrado" });
      }

      // Extraemos solo los nombres de permisos
      const permissions = roleWithPermissions.role_permissions.map(
        (rp: { permissions: { per_name: string } }) => rp.permissions.per_name,
      );

      if (!permissions.includes(permissionName)) {
        return res
          .status(403)
          .json({ message: "No tienes permisos suficientes" });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Error validando permisos" });
    }
  };
};

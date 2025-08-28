import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error no manejado:', err);

  // Error de conexión a la base de datos
  if (err.message.includes('connect') || err.message.includes('ECONNREFUSED')) {
    return res.status(500).json({
      error: 'Error de conexión a la base de datos',
      message: 'No se pudo conectar a la base de datos'
    });
  }

  // Error de Prisma
  if (err.message.includes('prisma') || err.message.includes('Prisma')) {
    return res.status(500).json({
      error: 'Error en la base de datos',
      message: 'Error al acceder a los datos'
    });
  }

  // Error genérico
  res.status(500).json({
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Algo salió mal'
  });
};

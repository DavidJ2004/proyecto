import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export interface User {
  usu_id: number;
  usu_name: string;
  usu_email: string;
  usu_password: string;
  role_id: number;
}

export const findUserByEmail = async (email: string): Promise<User | null> => {
  try {
    const user = await prisma.users.findUnique({
      where: { usu_email: email },
      // include: {role: true}
    });
    return user;
  } catch (error) {
    console.error("Error al buscar usuario por email:", error);
    throw error;
  }
};
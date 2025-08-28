import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Obtener todos los clientes
export const getClients = async (req: Request, res: Response) => {
  try {
    const clients = await prisma.clients.findMany({
      orderBy: {
        created_at: 'desc'
      }
    });
    res.json(clients);
  } catch (error) {
    console.error('Error obteniendo clientes:', error);
    res.status(500).json({ error: "Error obteniendo clientes" });
  }
};

// Crear un nuevo cliente
export const createClient = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, company, project_title, description, projectType, budget } = req.body;
    
    const newClient = await prisma.clients.create({
      data: {
        name,
        email,
        phone,
        company,
        project_title,
        description,
        project_type: projectType,
        budget: budget ? parseFloat(budget) : null,
        status: 'nuevo',
        estado_venta: 'prospecto',
        assigned_by: 'Secretario'
      }
    });

    // Crear seguimiento automático
    await prisma.follow_ups.create({
      data: {
        client_id: newClient.id,
        tipo: 'registro_cliente',
        descripcion: 'Cliente registrado por Secretario',
        usuario: 'Secretario'
      }
    });

    res.status(201).json(newClient);
  } catch (error) {
    console.error('Error creando cliente:', error);
    res.status(500).json({ error: "Error creando cliente" });
  }
};

// Actualizar un cliente
export const updateClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const updatedClient = await prisma.clients.update({
      where: { id: parseInt(id) },
      data: updates
    });

    res.json(updatedClient);
  } catch (error: any) {
    console.error('Error actualizando cliente:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Cliente no encontrado" });
    }
    res.status(500).json({ error: "Error actualizando cliente" });
  }
};

// Eliminar un cliente
export const deleteClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    await prisma.clients.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: "Cliente eliminado exitosamente" });
  } catch (error: any) {
    console.error('Error eliminando cliente:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Cliente no encontrado" });
    }
    res.status(500).json({ error: "Error eliminando cliente" });
  }
};

// Obtener seguimientos
export const getFollowUps = async (req: Request, res: Response) => {
  try {
    const followUps = await prisma.follow_ups.findMany({
      include: {
        client: true
      },
      orderBy: {
        fecha_creacion: 'desc'
      }
    });
    res.json(followUps);
  } catch (error) {
    console.error('Error obteniendo seguimientos:', error);
    res.status(500).json({ error: "Error obteniendo seguimientos" });
  }
};

// Crear seguimiento
export const createFollowUp = async (req: Request, res: Response) => {
  try {
    const { client_id, tipo, descripcion, usuario } = req.body;
    
    const newFollowUp = await prisma.follow_ups.create({
      data: {
        client_id: parseInt(client_id),
        tipo,
        descripcion,
        usuario
      }
    });

    res.status(201).json(newFollowUp);
  } catch (error) {
    console.error('Error creando seguimiento:', error);
    res.status(500).json({ error: "Error creando seguimiento" });
  }
};

// Obtener reuniones
export const getMeetings = async (req: Request, res: Response) => {
  try {
    const meetings = await prisma.meetings.findMany({
      include: {
        client: true
      },
      orderBy: {
        created_at: 'desc'
      }
    });
    res.json(meetings);
  } catch (error) {
    console.error('Error obteniendo reuniones:', error);
    res.status(500).json({ error: "Error obteniendo reuniones" });
  }
};

// Crear reunión
export const createMeeting = async (req: Request, res: Response) => {
  try {
    const { client_id, fecha, descripcion, usuario } = req.body;
    
    const newMeeting = await prisma.meetings.create({
      data: {
        client_id: parseInt(client_id),
        fecha: new Date(fecha),
        descripcion,
        created_by: usuario
      }
    });

    res.status(201).json(newMeeting);
  } catch (error) {
    console.error('Error creando reunión:', error);
    res.status(500).json({ error: "Error creando reunión" });
  }
};

import { Router } from "express";
import { 
  getClients, 
  createClient, 
  updateClient, 
  deleteClient,
  getFollowUps,
  createFollowUp,
  getMeetings,
  createMeeting
} from "../controllers/client.controllers.js";
import { authenticateToken } from "../middlewares/auth.middlewares.js";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

// Rutas de clientes
router.get("/clients", getClients);
router.post("/clients", createClient);
router.put("/clients/:id", updateClient);
router.delete("/clients/:id", deleteClient);

// Rutas de seguimientos
router.get("/followups", getFollowUps);
router.post("/followups", createFollowUp);

// Rutas de reuniones
router.get("/meetings", getMeetings);
router.post("/meetings", createMeeting);

export default router;

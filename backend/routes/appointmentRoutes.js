import express from "express";
import {
  bookAppointment,
  getMyAppointments,
} from "../controllers/appointmentController.js";
import { authorizeRoles, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/book", protect, authorizeRoles("patient"), bookAppointment);
router.get("/my", protect, authorizeRoles("patient"), getMyAppointments);

export default router;

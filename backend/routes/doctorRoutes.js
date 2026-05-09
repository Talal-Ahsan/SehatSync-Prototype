import express from "express";
import {
  getAllDoctors,
  getDoctorsBySpecialization,
} from "../controllers/doctorController.js";

const router = express.Router();

router.get("/", getAllDoctors);
router.get("/specialization/:specialization", getDoctorsBySpecialization);

export default router;

import express from "express";
import { submitHealthInput } from "../controllers/patientController.js";
import { authorizeRoles, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/submit-health-input",
  protect,
  authorizeRoles("patient"),
  submitHealthInput
);

export default router;

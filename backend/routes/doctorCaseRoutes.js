import express from "express";
import { getHighRiskCases } from "../controllers/doctorController.js";
import { authorizeRoles, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/high-risk-cases",
  protect,
  authorizeRoles("doctor"),
  getHighRiskCases
);

export default router;

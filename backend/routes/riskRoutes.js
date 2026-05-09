import express from "express";
import {
  assessRisk,
  getMyLatestRiskReport,
  testRiskEngine,
  testTriage,
} from "../controllers/riskController.js";
import { authorizeRoles, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/assess", protect, authorizeRoles("patient"), assessRisk);
router.get(
  "/my-latest",
  protect,
  authorizeRoles("patient"),
  getMyLatestRiskReport
);

// Development-only temporary routes for checking prototype logic without DB writes.
router.post("/test-engine", testRiskEngine);
router.post("/test-triage", testTriage);

export default router;

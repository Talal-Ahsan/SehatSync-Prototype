import express from "express";
import { testRiskEngine, testTriage } from "../controllers/riskController.js";

const router = express.Router();

router.post("/test-engine", testRiskEngine);
router.post("/test-triage", testTriage);

export default router;

import express from "express";
import { testRiskEngine } from "../controllers/riskController.js";

const router = express.Router();

router.post("/test-engine", testRiskEngine);

export default router;

import express from "express";
import { analyzeController } from "../src/controllers/analyzeController.js";

const router = express.Router();
router.post("/", analyzeController);

export default router;

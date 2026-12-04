import { Router } from "express";
import { createFeeling, getFeelings, deleteFeeling } from "../controllers/vaultController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", requireAuth, createFeeling);
router.get("/", requireAuth, getFeelings);
router.delete("/:id", requireAuth, deleteFeeling);

export default router;
import { Router } from "express";
import { register, login, logout, status } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { validateNext } from "../middleware/validateNext.js";

const router = Router();

router.post("/register", register);
router.all("/login", validateNext, login);
router.post("/logout", requireAuth, logout);
router.get("/status", status);

export default router;

import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import { googleSignIn } from "../controllers/google.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/google", googleSignIn);

export default router;

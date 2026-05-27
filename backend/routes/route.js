import express from "express";
import { getMessages } from "../controllers/messages.js";
import { login, register } from "../controllers/auth.js";
import { authMiddleware } from "../middleware/auth.js";

const router=express.Router();

router.get("/messages", authMiddleware, getMessages);
router.post("/signup", register);
router.post("/login", login);

export default router;
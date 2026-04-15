import { Router } from "express";
import { getProfile, updateProfile, deleteAccount } from "../controllers/userController.js";
import { register, login, validateToken } from "../controllers/authController.js";
import { authenticate } from "../middleware/auth.js";

export const userRouter = Router();

// Auth routes (no authentication required)
userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.post("/validate", authenticate, validateToken);

// Profile routes (authentication required)
userRouter.get("/:id", authenticate, getProfile);
userRouter.put("/:id", authenticate, updateProfile);
userRouter.delete("/:id", authenticate, deleteAccount);

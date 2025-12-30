import express from "express";
import {
  loginUser,
  registerUser,
  logoutUser,
  updateProfile,
  getMe,
} from "../controllers/userController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/logout", authMiddleware, logoutUser);
userRouter.post("/me", authMiddleware, getMe);
userRouter.put("/udateboard", authMiddleware, updateProfile);

export default userRouter;

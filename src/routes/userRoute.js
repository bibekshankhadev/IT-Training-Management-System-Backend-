import express from "express";
import {
  getInstructor,
  getMe,
  login,
  logout,
  register,
} from "../controllers/userController.js";
import upload from "../middlewares/upload.js";
import authMid from "../middlewares/authMid.js";

const userRouter = express.Router();

userRouter.post("/register", upload.single("image"), register);
userRouter.post("/login", login);
userRouter.get("/getme", authMid, getMe);
userRouter.get("/logout", authMid, logout);
userRouter.get("/instructor",  getInstructor);

export default userRouter;

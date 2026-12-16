import { Router } from "express";
import {
  createUser,
  getCurrentUser,
  loginUser,
  logoutUser,
} from "../controllers/auth.controller.js";
import { isAuth } from "../middlewares/isAuth.js";

const userRoute = Router();

userRoute.post("/signup", createUser);
userRoute.post("/login", loginUser);
userRoute.get("/logout", logoutUser);
userRoute.get("/get-user", isAuth, getCurrentUser);

export default userRoute;

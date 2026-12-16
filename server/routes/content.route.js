import { Router } from "express";
import { isAuth } from "../middlewares/isAuth.js";
import {
  generateContent,
  getMyContent,
} from "../controllers/content.controller.js";

const generateRoute = Router();

generateRoute.post("/generate", isAuth, generateContent);
generateRoute.get("/my-content", isAuth, getMyContent);

export default generateRoute;

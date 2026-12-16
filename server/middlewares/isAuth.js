import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

export const isAuth = (req, res, next) => {
  try {
    // 1. Get access token from cookies
    const token = req.cookies?.accessToken;

    // 2. Check if token exists
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please login.",
      });
    }

    // 3. Verify access token
    const decoded = jwt.verify(token, config.ACCESS_TOKEN_SECRET);

    // 4. Attach decoded user information to request
    req.userId = decoded.id ?? decoded.userId;

    // 5. Allow request to continue
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message:
        error.name === "TokenExpiredError"
          ? "Access token expired. Please refresh."
          : "Invalid access token. Please login again.",
    });
  }
};

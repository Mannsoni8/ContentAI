import express from "express";
import { config } from "./config/env.js";
import { connectDb } from "./lib/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRoute from "./routes/auth.route.js";
import generateRoute from "./routes/content.route.js";

const app = express();
const PORT = config.PORT;

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: config.CLIENT_URL,
    credentials: true,
  }),
);

app.use("/api/auth", userRoute);
app.use("/api/content", generateRoute);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    message: "Server is running",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

await connectDb();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

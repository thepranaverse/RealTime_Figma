import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import userRouter from "./routes/userRoute.js";
import boardRouter from "./routes/boardRoute.js";
import http from "http";
import setupSocket from "./config/socket.js";


const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 4000;
connectDB();
setupSocket(server);

// middlewares
app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

// api endpoints
app.use("/api/auth", userRouter);
app.use("/api/board", boardRouter);

// test route
app.get("/", (req, res) => {
  res.json({ message: "Backend running!" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// server started....
server.listen(PORT, () => console.log(`Server running on ${PORT}`));

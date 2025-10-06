// server.js
import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import http from "http";

import connectDB from "./Config/db.js";
import authRoutes from "./Routes/authRoutes.js";
import courseRoutes from "./Routes/courseRoutes.js";
import enrollmentRoutes from "./Routes/enrollmentRoutes.js";
import paymentsRouter from "./Routes/PaymentRoutes.js";
import adminRouter from "./Routes/adminRoutes.js";
import studentRouter from "./Routes/studentRoutes.js";
import { initSocket } from "./Socket/socket.js";

dotenv.config();
connectDB();

const app = express();

// --------------------
// Middlewares
// --------------------
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173", // frontend dev URL
    credentials: true,
  })
);

// --------------------
// __dirname for ESM
// --------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --------------------
// Ensure uploads folder exists
// --------------------
const uploadPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// Serve uploads
app.use(
  "/api/uploads",
  express.static(uploadPath, {
    setHeaders: (res) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
    },
  })
);

// --------------------
// API Routes
// --------------------
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enroll", enrollmentRoutes);
app.use("/api/student", studentRouter);
app.use("/api/admin", adminRouter);

if (process.env.ENABLE_PAYMENTS === "true") {
  app.use("/api/payments", paymentsRouter);
  console.log("✅ Payments API enabled");
} else {
  console.log("⚠️ Payments API disabled");
}

// --------------------
// Serve Vite frontend build
// --------------------
const clientBuildPath = path.join(__dirname, "my-project", "dist");

if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));

  // Catch-all route for SPA
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientBuildPath, "index.html"));
  });

  console.log("✅ Serving Vite frontend from dist folder");
} else {
  console.log(
    "⚠️ Vite dist folder not found. Run 'npm run build' inside my-project"
  );
}

// --------------------
// Create HTTP server
// --------------------
const server = http.createServer(app);

// --------------------
// Initialize Socket.IO
// --------------------
if (process.env.ENABLE_SOCKET === "true") {
  initSocket(server);
  console.log("✅ Socket.IO initialized");
} else {
  console.log("⚠️ Socket.IO disabled");
}

// --------------------
// Start server
// --------------------
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);

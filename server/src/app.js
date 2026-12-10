import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import healthRoutes from "./routes/healthRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

/**
 * Builds and returns the configured Express application.
 * Separating app creation from server.listen() makes API testing clean.
 */
export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: process.env.CLIENT_URL || "http://localhost:5173",
    })
  );
  app.use(express.json({ limit: "1mb" }));

  if (process.env.NODE_ENV !== "test") {
    app.use(morgan("dev"));
  }

  app.get("/", (_req, res) => {
    res.json({
      name: "TaskFlow API",
      version: "1.0.0",
      health: "/api/health",
      tasks: "/api/tasks",
    });
  });

  app.use("/api/health", healthRoutes);
  app.use("/api/tasks", taskRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

/**
 * GET /api/health
 * Confirms Express server availability and MongoDB connection readiness.
 */
router.get("/", (_req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    success: dbReady,
    status: dbReady ? "healthy" : "degraded",
    database: dbReady ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

export default router;

import "dotenv/config";
import { createApp } from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/taskflow";

async function startServer() {
  try {
    await connectDB(MONGODB_URI);
    console.log("Connected to MongoDB:", MONGODB_URI);

    const app = createApp();
    app.listen(PORT, () => {
      console.log(`TaskFlow API server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start TaskFlow server:", error.message);
    process.exit(1);
  }
}

startServer();

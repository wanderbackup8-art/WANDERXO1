import "./dotenv-config.js";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import destinationRoutes from "./routes/destination.routes.js";
import hiddenTripsRoutes from "./routes/hiddenTrips.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve API routes
const apiRouter = express.Router();
apiRouter.use("/destinations", destinationRoutes);
apiRouter.use("/hidden-trips", hiddenTripsRoutes);

// Explicit API 404 handler (must be after other API routes)
apiRouter.use((req, res) => {
  res.status(404).json({ success: false, message: "API route not found" });
});

app.use("/api", apiRouter);

// Global API Error Handler
app.use("/api", (err, req, res, next) => {
  console.error("API Error:", err);
  res.status(500).json({ success: false, message: err.message || "Internal Server Error" });
});

// API Status check
app.get("/", (req, res) => {
  res.json({ success: true, message: "WanderXO API is running" });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);

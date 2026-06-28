import express from "express";
import cors from "cors";
import type { Request, Response, NextFunction } from "express";
import { notesRouter } from "./routes/notes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/notes", notesRouter);

// Centralized error handler (Refactor Workflow)
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ error: "Invalid JSON in request body" });
    return;
  }
  res.status(500).json({ error: "Internal server error" });
});

const isTestEnv = process.env.NODE_ENV === "test" || process.env.VITEST;
if (!isTestEnv) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Notes API running on http://localhost:${PORT}`);
  });
}

export default app;

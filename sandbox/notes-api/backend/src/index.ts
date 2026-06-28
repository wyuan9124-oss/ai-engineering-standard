import express from "express";
import cors from "cors";
import { notesRouter } from "./routes/notes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/notes", notesRouter);

// Only start server when run directly (not during tests)
const isTestEnv = process.env.NODE_ENV === "test" || process.env.VITEST;
if (!isTestEnv) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Notes API running on http://localhost:${PORT}`);
  });
}

export default app;

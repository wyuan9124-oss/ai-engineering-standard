import { Router, Request, Response } from "express";
import { notesService } from "../services/notes.js";

export const notesRouter = Router();

// POST /api/notes — Create note
notesRouter.post("/", (req: Request, res: Response) => {
  const { title, content } = req.body;
  if (!title || typeof title !== "string" || title.trim().length === 0) {
    res.status(400).json({ error: "title is required" });
    return;
  }
  const note = notesService.create({ title: title.trim(), content });
  res.status(201).json(note);
});

// GET /api/notes — List all notes
notesRouter.get("/", (_req: Request, res: Response) => {
  const notes = notesService.findAll();
  res.json(notes);
});

// GET /api/notes/:id — Get one note
notesRouter.get("/:id", (req: Request, res: Response) => {
  const note = notesService.findOne(req.params.id);
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

// PUT /api/notes/:id — Update note
notesRouter.put("/:id", (req: Request, res: Response) => {
  const { title, content } = req.body;
  const updated = notesService.update(req.params.id, { title, content });
  if (!updated) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(updated);
});

// DELETE /api/notes/:id — Delete note
notesRouter.delete("/:id", (req: Request, res: Response) => {
  const deleted = notesService.remove(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.status(204).send();
});

import { Router, Request, Response } from "express";
import { notesService } from "../services/notes.js";
import { validateCreateNote } from "../utils/validation.js";

export const notesRouter = Router();

// Body validation guard (Hotfix: prevents null/undefined body from crashing server)
notesRouter.use((req: Request, res: Response, next) => {
  if (["POST", "PUT"].includes(req.method) && (!req.body || typeof req.body !== "object")) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  next();
});

notesRouter.post("/", (req: Request, res: Response) => {
  const errors = validateCreateNote(req.body);
  if (errors.length > 0) {
    res.status(400).json({ errors });
    return;
  }
  const note = notesService.create({ title: req.body.title.trim(), content: req.body.content });
  res.status(201).json(note);
});

notesRouter.get("/", (_req: Request, res: Response) => {
  res.json(notesService.findAll());
});

notesRouter.get("/:id", (req: Request, res: Response) => {
  const note = notesService.findOne(req.params.id);
  if (!note) { res.status(404).json({ error: "Not found" }); return; }
  res.json(note);
});

notesRouter.put("/:id", (req: Request, res: Response) => {
  const updated = notesService.update(req.params.id, req.body);
  if (!updated) { res.status(404).json({ error: "Not found" }); return; }
  res.json(updated);
});

notesRouter.delete("/:id", (req: Request, res: Response) => {
  if (!notesService.remove(req.params.id)) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.status(204).send();
});

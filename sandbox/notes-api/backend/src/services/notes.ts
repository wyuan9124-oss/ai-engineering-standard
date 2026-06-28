import { v4 as uuidv4 } from "uuid";
import type { Note, CreateNoteDto, UpdateNoteDto } from "../types/note.js";

export class NotesService {
  private notes: Map<string, Note> = new Map();

  create(dto: CreateNoteDto): Note {
    const now = new Date().toISOString();
    const note: Note = {
      id: uuidv4(),
      title: dto.title,
      content: dto.content || "",
      createdAt: now,
      updatedAt: now,
    };
    this.notes.set(note.id, note);
    return note;
  }

  findAll(): Note[] {
    return Array.from(this.notes.values());
  }

  findOne(id: string): Note | undefined {
    return this.notes.get(id);
  }

  update(id: string, dto: UpdateNoteDto): Note | undefined {
    const existing = this.notes.get(id);
    if (!existing) return undefined;
    const updated: Note = {
      ...existing,
      title: dto.title ?? existing.title,
      content: dto.content ?? existing.content,
      updatedAt: new Date().toISOString(),
    };
    this.notes.set(id, updated);
    return updated;
  }

  remove(id: string): boolean {
    return this.notes.delete(id);
  }
}

export const notesService = new NotesService();

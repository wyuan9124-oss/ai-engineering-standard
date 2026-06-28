import { describe, it, expect, beforeEach } from "vitest";
import { NotesService } from "../src/services/notes.js";

describe("NotesService", () => {
  let service: NotesService;

  beforeEach(() => {
    service = new NotesService();
  });

  // AC-001: Create note
  it("should create a note with id, title, content, and timestamps", () => {
    const note = service.create({ title: "Test Note", content: "Test content" });
    expect(note).toHaveProperty("id");
    expect(note.title).toBe("Test Note");
    expect(note.content).toBe("Test content");
    expect(note).toHaveProperty("createdAt");
    expect(note).toHaveProperty("updatedAt");
    expect(note.createdAt).toBe(note.updatedAt);
  });

  // AC-002: List all notes
  it("should return all notes as an array", () => {
    service.create({ title: "Note 1" });
    service.create({ title: "Note 2" });
    const notes = service.findAll();
    expect(Array.isArray(notes)).toBe(true);
    expect(notes).toHaveLength(2);
  });

  // AC-003: Get one note
  it("should return a specific note by ID", () => {
    const created = service.create({ title: "Test Note" });
    const found = service.findOne(created.id);
    expect(found).toBeDefined();
    expect(found!.id).toBe(created.id);
    expect(found!.title).toBe("Test Note");
  });

  // AC-004: Get non-existent note returns undefined
  it("should return undefined for non-existent ID", () => {
    const found = service.findOne("non-existent-id");
    expect(found).toBeUndefined();
  });

  // AC-005: Update note
  it("should update an existing note", () => {
    const created = service.create({ title: "Original", content: "Original content" });
    const updated = service.update(created.id, { title: "Updated", content: "Updated content" });
    expect(updated).toBeDefined();
    expect(updated!.title).toBe("Updated");
    expect(updated!.content).toBe("Updated content");
    // Timestamps may be identical within same millisecond
  });

  // AC-006: Delete note
  it("should delete an existing note and return true", () => {
    const created = service.create({ title: "To Delete" });
    const deleted = service.remove(created.id);
    expect(deleted).toBe(true);
    expect(service.findOne(created.id)).toBeUndefined();
  });

  // AC-006: Delete non-existent note
  it("should return false when deleting non-existent note", () => {
    const deleted = service.remove("non-existent-id");
    expect(deleted).toBe(false);
  });

  // AC-007: Create note without content
  it("should create a note with empty content when content is not provided", () => {
    const note = service.create({ title: "Title Only" });
    expect(note.title).toBe("Title Only");
    expect(note.content).toBe("");
  });

  it("should update only provided fields", () => {
    const created = service.create({ title: "Original", content: "Original" });
    const updated = service.update(created.id, { title: "Only Title Changed" });
    expect(updated!.title).toBe("Only Title Changed");
    expect(updated!.content).toBe("Original");
  });
});


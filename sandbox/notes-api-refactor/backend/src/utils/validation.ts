export interface ValidationError {
  field: string;
  message: string;
}

export function validateCreateNote(body: any): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!body || typeof body !== "object") {
    errors.push({ field: "body", message: "Request body is required" });
    return errors;
  }
  if (!body.title || typeof body.title !== "string" || body.title.trim().length === 0) {
    errors.push({ field: "title", message: "title is required and must be a non-empty string" });
  }
  return errors;
}

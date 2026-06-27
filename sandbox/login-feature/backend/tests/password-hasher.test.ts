// ============================================================
// TASK-003 Tests: PasswordHasher
// AC-003-1 through AC-003-5
// ============================================================

import { describe, it, expect } from "vitest";
import { hashPassword, verifyPassword, getDummyHash } from "../src/password-hasher";

describe("PasswordHasher", () => {
  describe("hashPassword", () => {
    it("AC-003-1: should return a 60-character string starting with $2a$ or $2b$", async () => {
      const hash = await hashPassword("test");
      expect(hash).toHaveLength(60);
      expect(hash.startsWith("$2a$") || hash.startsWith("$2b$")).toBe(true);
    });

    it("AC-003-4: should produce different hashes for the same input (random salt)", async () => {
      const hash1 = await hashPassword("same-password");
      const hash2 = await hashPassword("same-password");
      expect(hash1).not.toBe(hash2);
    });

    it("AC-003-5: should take measurable time (cost factor is applied)", async () => {
      const start = Date.now();
      await hashPassword("benchmark-test");
      const elapsed = Date.now() - start;
      // At cost factor 12, this should take >> 1ms. At cost 4 (test), still > 0.
      expect(elapsed).toBeGreaterThan(0);
    });
  });

  describe("verifyPassword", () => {
    it("AC-003-2: should return true for matching password", async () => {
      const hash = await hashPassword("correct-password");
      const result = await verifyPassword("correct-password", hash);
      expect(result).toBe(true);
    });

    it("AC-003-3: should return false for non-matching password", async () => {
      const hash = await hashPassword("correct-password");
      const result = await verifyPassword("wrong-password", hash);
      expect(result).toBe(false);
    });

    it("should return false for empty password against real hash", async () => {
      const hash = await hashPassword("some-password");
      const result = await verifyPassword("", hash);
      expect(result).toBe(false);
    });
  });

  describe("getDummyHash", () => {
    it("should return a valid bcrypt hash string", () => {
      const dummy = getDummyHash();
      expect(dummy).toHaveLength(60);
      expect(dummy.startsWith("$2a$") || dummy.startsWith("$2b$")).toBe(true);
    });

    it("should return the same hash every time (cached at module load)", () => {
      const d1 = getDummyHash();
      const d2 = getDummyHash();
      expect(d1).toBe(d2);
    });

    it("should not verify against a real password", async () => {
      const dummy = getDummyHash();
      const result = await verifyPassword("anything", dummy);
      // The dummy hash is for "__dummy_constant_time_mitigation__",
      // so "anything" should not match
      expect(result).toBe(false);
    });
  });
});

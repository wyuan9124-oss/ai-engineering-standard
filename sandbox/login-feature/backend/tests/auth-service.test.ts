// ============================================================
// TASK-006 Tests: AuthService
// AC-006-1 through AC-006-6
// ============================================================

import { describe, it, expect, vi, beforeEach } from "vitest";

// Use vi.hoisted to ensure mocks are available before module import
const mockFindByEmail = vi.hoisted(() => vi.fn());
const mockVerifyPassword = vi.hoisted(() => vi.fn());
const mockGetDummyHash = vi.hoisted(() => vi.fn());

vi.mock("../src/user-repository", () => ({
  findByEmail: mockFindByEmail,
}));

vi.mock("../src/password-hasher", () => ({
  verifyPassword: mockVerifyPassword,
  getDummyHash: mockGetDummyHash,
}));

import { verifyCredentials } from "../src/auth-service";

const TEST_USER = {
  id: "usr-001",
  email: "admin@test.local",
  passwordHash: "$2a$12$realhashvaluehere...",
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
};

const DUMMY_HASH = "$2a$12$dummyhashvaluehere...";

beforeEach(() => {
  vi.clearAllMocks();
  mockGetDummyHash.mockReturnValue(DUMMY_HASH);
});

describe("AuthService — verifyCredentials", () => {
  describe("AC-006-1: successful login", () => {
    it("should return success with user profile for valid credentials", async () => {
      mockFindByEmail.mockResolvedValue(TEST_USER);
      mockVerifyPassword.mockResolvedValue(true);

      const result = await verifyCredentials("admin@test.local", "Test@1234");

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.user.id).toBe("usr-001");
        expect(result.user.email).toBe("admin@test.local");
      }
    });

    it("should normalize email before lookup", async () => {
      mockFindByEmail.mockResolvedValue(TEST_USER);
      mockVerifyPassword.mockResolvedValue(true);

      await verifyCredentials("  Admin@Test.Local  ", "Test@1234");

      expect(mockFindByEmail).toHaveBeenCalledWith("admin@test.local");
    });
  });

  describe("AC-006-2: wrong password", () => {
    it("should return generic failure for wrong password", async () => {
      mockFindByEmail.mockResolvedValue(TEST_USER);
      mockVerifyPassword.mockResolvedValue(false);

      const result = await verifyCredentials("admin@test.local", "wrong");

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.reason).toBe("invalid_credentials");
      }
    });
  });

  describe("AC-006-3: unknown email", () => {
    it("should return generic failure for unknown email", async () => {
      mockFindByEmail.mockResolvedValue(null);
      mockVerifyPassword.mockResolvedValue(false);

      const result = await verifyCredentials("unknown@test.local", "anything");

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.reason).toBe("invalid_credentials");
      }
    });
  });

  describe("AC-006-4: identical error objects", () => {
    it("should return structurally identical errors for wrong password vs unknown email", async () => {
      // Wrong password
      mockFindByEmail.mockResolvedValue(TEST_USER);
      mockVerifyPassword.mockResolvedValue(false);

      const wrongPassResult = await verifyCredentials("admin@test.local", "wrong");

      vi.clearAllMocks();
      mockGetDummyHash.mockReturnValue(DUMMY_HASH);

      // Unknown email
      mockFindByEmail.mockResolvedValue(null);
      mockVerifyPassword.mockResolvedValue(false);

      const unknownResult = await verifyCredentials("unknown@test.local", "anything");

      expect(wrongPassResult).toEqual(unknownResult);
      expect(wrongPassResult).toEqual({
        success: false,
        reason: "invalid_credentials",
      });
    });
  });

  describe("AC-006-5: case-insensitive email", () => {
    it("should succeed with differently-cased email", async () => {
      mockFindByEmail.mockResolvedValue(TEST_USER);
      mockVerifyPassword.mockResolvedValue(true);

      const result = await verifyCredentials("ADMIN@TEST.LOCAL", "Test@1234");

      expect(result.success).toBe(true);
      expect(mockFindByEmail).toHaveBeenCalledWith("admin@test.local");
    });
  });

  describe("AC-006-6: timing-safe verification", () => {
    it("should call verifyPassword even when user is not found (dummy hash)", async () => {
      mockFindByEmail.mockResolvedValue(null);
      mockVerifyPassword.mockResolvedValue(false);

      await verifyCredentials("unknown@test.local", "password123");

      expect(mockVerifyPassword).toHaveBeenCalledTimes(1);
      expect(mockVerifyPassword).toHaveBeenCalledWith("password123", DUMMY_HASH);
    });

    it("should call getDummyHash when user is not found", async () => {
      mockFindByEmail.mockResolvedValue(null);
      mockVerifyPassword.mockResolvedValue(false);

      await verifyCredentials("unknown@test.local", "password123");

      expect(mockGetDummyHash).toHaveBeenCalledTimes(1);
    });

    it("should NOT call getDummyHash when user IS found", async () => {
      mockFindByEmail.mockResolvedValue(TEST_USER);
      mockVerifyPassword.mockResolvedValue(true);

      await verifyCredentials("admin@test.local", "Test@1234");

      expect(mockGetDummyHash).not.toHaveBeenCalled();
    });
  });
});

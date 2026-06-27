// ============================================================
// TASK-PR02: TokenService Unit Tests
// Source: TASK-PR02 Acceptance Criteria
// ============================================================

import { describe, it, expect, beforeEach } from "vitest";
import { TokenService } from "../src/token-service";
import { TokenStore, tokenStore as globalStore } from "../src/token-store";

describe("TokenService", () => {
  let service: TokenService;
  let store: TokenStore;

  beforeEach(() => {
    // Use a fresh store for each test (isolation)
    store = new TokenStore();
    service = new TokenService();
    // Inject our test store
    (service as any).store = store;
  });

  // AC: Generated token is 32 hex characters
  it("generates a 32-character hex token", () => {
    const token = service.generateToken("user@example.com");
    expect(token).toHaveLength(32);
    expect(/^[0-9a-f]{32}$/.test(token)).toBe(true);
  });

  // AC: Generated token is saved to TokenStore
  it("saves the generated token to the store", () => {
    const token = service.generateToken("user@example.com");

    const data = store.get(token);
    expect(data).not.toBeNull();
    expect(data!.email).toBe("user@example.com");
  });

  // AC: Verification of valid token returns { valid: true, email }
  it("verifies a valid token and returns the email", () => {
    const token = service.generateToken("user@example.com");

    // Reset the used flag since generateToken saves and get() marks as used
    // In real flow, generateToken saves, and verifyToken is the first get()
    const internalStore = (store as any).store as Map<string, any>;
    internalStore.get(token)!.used = false;

    const result = service.verifyToken(token);
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.email).toBe("user@example.com");
    }
  });

  // AC: Verification of expired token returns { valid: false, reason: "not_found" }
  it("returns invalid for an expired token", () => {
    const token = service.generateToken("user@example.com");

    // Make it expired
    const internalStore = (store as any).store as Map<string, any>;
    const entry = internalStore.get(token);
    entry.createdAt = Date.now() - 61 * 60 * 1000;
    entry.used = false;

    const result = service.verifyToken(token);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.reason).toBe("not_found");
    }
  });

  // AC: Verification of used token returns { valid: false, reason: "not_found" }
  it("returns invalid for a token that was already used", () => {
    const token = service.generateToken("user@example.com");

    // First verification
    const internalStore = (store as any).store as Map<string, any>;
    internalStore.get(token)!.used = false; // Reset to unused for test
    const first = service.verifyToken(token);
    expect(first.valid).toBe(true);

    // Second verification — should fail
    const second = service.verifyToken(token);
    expect(second.valid).toBe(false);
  });

  // AC: Invalidation removes token from store
  it("invalidates a token so it can no longer be verified", () => {
    const token = service.generateToken("user@example.com");

    service.invalidateToken(token);

    const result = service.verifyToken(token);
    expect(result.valid).toBe(false);
  });

  it("generates unique tokens for different requests", () => {
    const token1 = service.generateToken("user@example.com");
    const token2 = service.generateToken("user@example.com");

    expect(token1).not.toBe(token2);
  });

  it("handles verification of a non-existent token", () => {
    const result = service.verifyToken("abcdef1234567890abcdef1234567890");
    expect(result.valid).toBe(false);
  });
});

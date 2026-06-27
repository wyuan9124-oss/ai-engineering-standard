// ============================================================
// TASK-PR01: TokenStore Unit Tests
// Source: TASK-PR01 Acceptance Criteria
// ============================================================

import { describe, it, expect, beforeEach } from "vitest";
import { TokenStore } from "../src/token-store";

describe("TokenStore", () => {
  let store: TokenStore;

  beforeEach(() => {
    store = new TokenStore();
  });

  // AC: Token can be saved and retrieved
  it("saves and retrieves a valid token", () => {
    store.save("abc123def456", "user@example.com");
    const data = store.get("abc123def456");
    expect(data).not.toBeNull();
    expect(data!.email).toBe("user@example.com");
    expect(data!.token).toBe("abc123def456");
    expect(data!.used).toBe(true); // Marked as used on get
  });

  // AC: Expired token is rejected
  it("rejects an expired token", () => {
    // Manually create an expired token by manipulating createdAt
    store.save("expired-token-001", "user@example.com");
    // Access internal store to set createdAt to 61 minutes ago
    const internalStore = (store as any).store as Map<string, any>;
    const entry = internalStore.get("expired-token-001");
    entry.createdAt = Date.now() - 61 * 60 * 1000; // 61 minutes ago
    entry.used = false; // Reset the used flag

    const data = store.get("expired-token-001");
    expect(data).toBeNull();
  });

  // AC: Used token is rejected on second get
  it("rejects a token that has already been used", () => {
    store.save("one-time-token", "user@example.com");

    // First use — should succeed
    const first = store.get("one-time-token");
    expect(first).not.toBeNull();

    // Second use — should fail
    const second = store.get("one-time-token");
    expect(second).toBeNull();
  });

  // AC: Non-existent token returns null
  it("returns null for a non-existent token", () => {
    const data = store.get("non-existent-token");
    expect(data).toBeNull();
  });

  it("deletes a token from the store", () => {
    store.save("token-to-delete", "user@example.com");
    expect(store.size).toBe(1);

    store.delete("token-to-delete");
    expect(store.size).toBe(0);
    expect(store.get("token-to-delete")).toBeNull();
  });

  it("delete is idempotent", () => {
    store.delete("non-existent");
    // Should not throw
    expect(store.size).toBe(0);
  });

  it("cleans up expired tokens", () => {
    store.save("fresh-token", "fresh@example.com");
    store.save("expired-token", "old@example.com");

    // Make the second token expired
    const internalStore = (store as any).store as Map<string, any>;
    const entry = internalStore.get("expired-token");
    entry.createdAt = Date.now() - 61 * 60 * 1000;

    const removed = store.cleanup();
    expect(removed).toBe(1);
    expect(store.get("fresh-token")).not.toBeNull();
    expect(store.get("expired-token")).toBeNull();
  });
});

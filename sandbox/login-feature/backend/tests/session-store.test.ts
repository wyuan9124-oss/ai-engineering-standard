// ============================================================
// TASK-005 Tests: SessionStore
// AC-005-1 through AC-005-5
// ============================================================

import { describe, it, expect, beforeEach } from "vitest";
import { _InMemorySessionStore } from "../src/session-store";
import type { SessionStore } from "../src/session-store";
import type { SessionData } from "../src/types";

function makeData(overrides?: Partial<SessionData>): SessionData {
  return {
    userId: "user-1",
    email: "test@example.com",
    createdAt: Date.now(),
    lastAccessedAt: Date.now(),
    ...overrides,
  };
}

describe("SessionStore interface", () => {
  // Test both implementations through the same suite
  const stores: { name: string; factory: () => SessionStore }[] = [
    {
      name: "InMemorySessionStore",
      factory: () => new _InMemorySessionStore(),
    },
  ];

  for (const { name, factory } of stores) {
    describe(name, () => {
      let store: SessionStore;

      beforeEach(() => {
        store = factory();
      });

      it("AC-005-1: set then get returns the stored data", async () => {
        const data = makeData();
        await store.set("tok-1", data, 60);
        const result = await store.get("tok-1");
        expect(result).toEqual(data);
      });

      it("AC-005-2: get after TTL expiry returns null", async () => {
        const data = makeData();
        await store.set("tok-expire", data, 1); // 1 second TTL

        // Immediately should be available
        const immediate = await store.get("tok-expire");
        expect(immediate).toEqual(data);

        // Wait for expiry
        await new Promise((resolve) => setTimeout(resolve, 1100));

        const expired = await store.get("tok-expire");
        expect(expired).toBeNull();
      });

      it("AC-005-3: delete then get returns null", async () => {
        await store.set("tok-del", makeData(), 60);
        await store.delete("tok-del");
        const result = await store.get("tok-del");
        expect(result).toBeNull();
      });

      it("AC-005-4: get for non-existent token returns null", async () => {
        const result = await store.get("nonexistent-token");
        expect(result).toBeNull();
      });

      it("delete is idempotent — does not throw for non-existent token", async () => {
        await expect(
          store.delete("nonexistent-token")
        ).resolves.toBeUndefined();
      });

      it("should overwrite existing token with new data", async () => {
        const data1 = makeData({ userId: "user-1" });
        const data2 = makeData({ userId: "user-2" });

        await store.set("tok-overwrite", data1, 60);
        await store.set("tok-overwrite", data2, 60);

        const result = await store.get("tok-overwrite");
        expect(result).toEqual(data2);
      });
    });
  }
});

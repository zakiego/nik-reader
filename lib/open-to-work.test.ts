import { describe, expect, it } from "vitest";
import {
  hasSeenOpenToWork,
  markOpenToWorkSeen,
  shouldShowOpenToWork,
} from "./open-to-work";

const memoryStore = () => {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
};

const brokenStore = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("blocked");
  },
};

describe("open-to-work dialog", () => {
  it("shows for a new visitor", () => {
    expect(shouldShowOpenToWork(memoryStore())).toBe(true);
  });

  it("shows only once", () => {
    const store = memoryStore();
    expect(hasSeenOpenToWork(store)).toBe(false);
    expect(markOpenToWorkSeen(store)).toBe(true);
    expect(shouldShowOpenToWork(store)).toBe(false);
    expect(hasSeenOpenToWork(store)).toBe(true);
  });

  it("stays hidden when storage is blocked", () => {
    expect(shouldShowOpenToWork(brokenStore)).toBe(false);
    expect(hasSeenOpenToWork(brokenStore)).toBe(false);
    expect(markOpenToWorkSeen(brokenStore)).toBe(false);
  });

  it("reports a failed save when storage reads but can't write", () => {
    const readOnly = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(shouldShowOpenToWork(readOnly)).toBe(true);
    expect(markOpenToWorkSeen(readOnly)).toBe(false);
  });

  it("stays hidden without storage", () => {
    expect(shouldShowOpenToWork(undefined)).toBe(false);
  });
});

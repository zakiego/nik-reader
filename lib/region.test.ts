import { describe, expect, it } from "vitest";
import { getRegionLevel } from "~/lib/region";

describe("getRegionLevel", () => {
  it("lists every province at the top", () => {
    const level = getRegionLevel("");
    expect(level?.trail).toEqual([]);
    expect(level?.children).toHaveLength(34);
    expect(level?.children[0]).toEqual({ code: "11", name: "ACEH" });
  });

  it("lists the regencies of a province", () => {
    const level = getRegionLevel("31");
    expect(level?.trail).toEqual([{ code: "31", name: "DKI JAKARTA" }]);
    expect(level?.children.map((c) => c.code)).toEqual([
      "3101",
      "3171",
      "3172",
      "3173",
      "3174",
      "3175",
    ]);
  });

  it("lists the districts of a regency with the full trail", () => {
    const level = getRegionLevel("1101");
    expect(level?.trail.map((t) => t.code)).toEqual(["11", "1101"]);
    expect(level?.children[0]).toEqual({ code: "110101", name: "BAKONGAN" });
    expect(level?.children.every((c) => c.code.startsWith("1101"))).toBe(true);
  });

  it("returns null for unknown or malformed codes", () => {
    expect(getRegionLevel("99")).toBeNull();
    expect(getRegionLevel("9999")).toBeNull();
    expect(getRegionLevel("110101")).toBeNull();
    expect(getRegionLevel("abc")).toBeNull();
  });
});

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, it } from "vitest";
import { cloverPhotoIds } from "../clover/photos.generated";

// These two files previously appeared under 168 different product IDs.
const rejectedHashes = new Set([
  "61ebc45b98b37df07049c05c0793332824a94b4a38d8afbf2c8da1f939782e8d",
  "df4dea2e3f888bff20b8ddf4b9d8333421ff4582a4790ff8e625fa5c5a3566fd",
]);

it("serves both WebP sizes for each listed product photo and excludes the old placeholder", () => {
  expect(new Set(cloverPhotoIds).size).toBe(cloverPhotoIds.length);
  for (const id of cloverPhotoIds) {
    for (const size of [400, 1200]) {
      const bytes = readFileSync(resolve("public/menu/clover", `${id}-${size}.webp`));
      expect(bytes.toString("ascii", 8, 12)).toBe("WEBP");
      expect(rejectedHashes.has(createHash("sha256").update(bytes).digest("hex"))).toBe(false);
    }
  }
});

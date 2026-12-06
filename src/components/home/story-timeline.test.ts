import { describe, expect, it } from "vitest";
import { restaurantLocations } from "@/config/locations";
import { buildStoryTimeline } from "./story-timeline";

describe("Café Bolon kitchens timeline", () => {
  it("uses the same store statuses as the public locations registry", () => {
    const timeline = buildStoryTimeline(restaurantLocations);
    expect(timeline.map(({ place }) => place.en)).toEqual(["NDG", "Saint-Léonard"]);
    expect(timeline.map(({ status }) => status)).toEqual(["present", "present"]);
    expect(timeline.every(({ note }) => note.en === "Open now")).toBe(true);
  });

  it("reacts to future lifecycle changes without changing the page copy", () => {
    const changed = restaurantLocations.map((entry) =>
      entry.id === "loc-saint-leonard"
        ? { ...entry, lifecycleStatus: "temporarily_closed" as const }
        : entry,
    );
    const timeline = buildStoryTimeline(changed);
    expect(timeline.find((entry) => entry.place.en === "Saint-Léonard")).toMatchObject({
      status: "paused",
      note: { en: "Temporarily closed", fr: "Fermé temporairement" },
    });
  });

  it("fails instead of silently inventing a milestone when location data is missing", () => {
    expect(() => buildStoryTimeline([])).toThrow("Missing Café Bolon location");
  });
});

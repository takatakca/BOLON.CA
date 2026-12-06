/**
 * Directory of the places Café Bolon can be found online.
 *
 * Only verified destinations are listed: no URL, rating or review text is invented here. The social profiles,
 * Yelp, TripAdvisor and the delivery-app pages are added when Matt confirms them (docs/BLOCAGES.md).
 */

import { pppBusiness } from "@/config/business";
import { NDG_LOCATION_ID, restaurantLocations } from "@/config/locations";

export type PresenceCategory = "social" | "review" | "directory" | "ordering" | "legacy";
export type PresenceStatus = "active" | "legacy" | "unverified";
export type PresenceIconKey =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "x"
  | "google"
  | "yelp"
  | "tripadvisor"
  | "birdeye"
  | "resto-en-ligne"
  | "trustindex"
  | "too-good-to-go"
  | "order-online"
  | "setmore"
  | "linktree"
  | "uber-eats"
  | "doordash"
  | "skip";

export interface PresenceRecord {
  id: string;
  name: string;
  category: PresenceCategory;
  url: string | null;
  /** "brand" or a `RestaurantLocation.id`. */
  locationScope: "brand" | string;
  status: PresenceStatus;
  blurbEn: string;
  blurbFr: string;
  iconKey: PresenceIconKey;
}

const ndg = restaurantLocations.find((l) => l.id === NDG_LOCATION_ID)!;

export const presenceDirectory: PresenceRecord[] = [
  {
    id: "review-google",
    name: "Google",
    category: "review",
    url: pppBusiness.google.listingUrl,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Find the NDG location on Google Maps — read and leave a review.",
    blurbFr: "Trouvez l'emplacement NDG sur Google Maps — lisez et laissez un avis.",
    iconKey: "google",
  },
];

export function presenceByCategory(category: PresenceCategory) {
  return presenceDirectory.filter((p) => p.category === category);
}

export function activePresence() {
  return presenceDirectory.filter((p) => p.status !== "legacy");
}

export function legacyPresence() {
  return presenceDirectory.filter((p) => p.status === "legacy");
}

/** Records that are current AND actually have a destination to send people to. */
export function livePresence(category?: PresenceCategory) {
  return presenceDirectory.filter(
    (p) => p.status !== "legacy" && !!p.url && (!category || p.category === category),
  );
}

/** Factual counts for the page header — derived, never hardcoded. */
export function presenceCounts() {
  const live = livePresence();
  return {
    total: live.length,
    social: live.filter((p) => p.category === "social").length,
    ordering: live.filter((p) => p.category === "ordering").length,
    reviews: live.filter((p) => p.category === "review" || p.category === "directory").length,
  };
}

/** Short, human location context for a record ("NDG", "Montréal-Nord"…). */
export function presenceLocationLabel(record: PresenceRecord): string | null {
  if (record.locationScope === "brand") return null;
  return restaurantLocations.find((l) => l.id === record.locationScope)?.neighborhood ?? null;
}

export { ndg };

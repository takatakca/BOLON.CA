/**
 * Canonical customer-facing business record for the Café Bolon website.
 *
 * Single source of truth: no component may hardcode the address, phone,
 * Google identity or social URLs. Values marked `null` are NOT confirmed and
 * must render as a truthful fallback rather than an invented value.
 */

import { currentBrandSameAs } from "@/config/external-presence";

export interface GoogleProfileSnapshot {
  /** Owner-supplied Google listing values. Replace with a live sync later. */
  rating: number | null;
  reviewCount: number | null;
  priceRange: string | null;
  /** ISO date of the last verified read of the Google listing. */
  lastSyncedAt: string | null;
}

export type DayKey =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface HoursConfig {
  /** null = weekly hours not confirmed yet. Never invent a schedule. */
  weekly: Record<DayKey, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; opens: string; closes: string }> | null;
  holidayHours: Array<{ date: string; label: string; closed: boolean }> | null;
  temporaryClosure: { from: string; to: string | null; reason: string } | null;
  /** Short status string as last seen on the Google listing. */
  currentStatusNote: string | null;
}

const e164 = "+14509994999";

const NDG_ADDRESS_ONE_LINE = "6280 Av. Somerled, Montréal, QC H3X 2B6";
const NDG_QUERY = `Café Bolon, ${NDG_ADDRESS_ONE_LINE}`;

/** Café Bolon, NDG kitchen (the default storefront). Source of truth: COMPANY-INFORMATION.md v3. */
export const pppBusiness = {
  brandName: "Café Bolon",
  locationName: "Notre Dame de Grace",
  shortLocationName: "NDG",
  displayName: "Café Bolon (Notre Dame de Grace)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return NDG_ADDRESS_ONE_LINE;
    },
  },

  phone: {
    display: "(450) 999-4999",
    e164,
    href: `tel:${e164}`,
  },

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  website: "https://bolon.ca/",

  google: {
    /** No confirmed Google entity id for Café Bolon NDG in this repository: never reuse another brand's. */
    fid: null as string | null,
    ludocid: null as string | null,
    listingUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(NDG_QUERY),
    reviewsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(NDG_QUERY),
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(NDG_QUERY),
    embedUrl: "https://www.google.com/maps?q=" + encodeURIComponent(NDG_QUERY) + "&output=embed",
  },

  /** Not confirmed for Café Bolon: no rating, no review count, no price range is invented. */
  googleProfile: {
    rating: null as number | null,
    reviewCount: null as number | null,
    priceRange: null as string | null,
    lastSyncedAt: null as string | null,
  } satisfies GoogleProfileSnapshot,

  hours: {
    weekly: {
      monday: [{ opens: "11:00", closes: "23:00" }],
      tuesday: [{ opens: "11:00", closes: "23:00" }],
      wednesday: [{ opens: "11:00", closes: "23:00" }],
      thursday: [{ opens: "11:00", closes: "23:00" }],
      friday: [{ opens: "11:00", closes: "23:00" }],
      saturday: [{ opens: "11:00", closes: "23:00" }],
      sunday: [{ opens: "11:00", closes: "23:00" }],
    },
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
  ],

  /** No Café Bolon social account is confirmed yet (see docs/BLOCAGES.md). */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    pinterest: null as string | null,
  },

  legacyExternalMenuUrl: null as string | null,
} as const;

/**
 * Only confirmed Café Bolon profiles (none yet).
 */
export const businessSameAs = [pppBusiness.website, ...currentBrandSameAs];

/** Restaurant / LocalBusiness JSON-LD built only from confirmed fields. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: pppBusiness.displayName,
    url: pppBusiness.website,
    telephone: pppBusiness.phone.e164,
    priceRange: pppBusiness.googleProfile.priceRange ?? undefined,
    servesCuisine: ["Latin American", "Empanadas", "Nachos"],
    address: {
      "@type": "PostalAddress",
      streetAddress: pppBusiness.address.line1,
      addressLocality: pppBusiness.address.city,
      addressRegion: pppBusiness.address.province,
      postalCode: pppBusiness.address.postalCode,
      addressCountry: "CA",
    },
    hasMap: pppBusiness.google.listingUrl,
    sameAs: businessSameAs,
    aggregateRating:
      pppBusiness.googleProfile.rating && pppBusiness.googleProfile.reviewCount
        ? {
            "@type": "AggregateRating",
            ratingValue: pppBusiness.googleProfile.rating,
            reviewCount: pppBusiness.googleProfile.reviewCount,
          }
        : undefined,
  };
}

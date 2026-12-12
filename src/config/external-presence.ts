/**
 * Single customer-facing registry of every external Café Bolon destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

/**
 * Marketplace help/tracking pages are generic. The storefront URL of a marketplace is brand-specific and comes from
 * `src/config/brands.ts` (`useOrderingChannels`); `orderingUrl` here stays empty on purpose so no other brand's
 * store page can ever be shown as Café Bolon's.
 */
export const orderingChannels: OrderingChannelConfig[] = [
  {
    id: "uber_eats",
    name: "Uber Eats",
    orderingUrl: "",
    supportUrl: "https://help.uber.com/ubereats",
    trackingUrl: "https://www.ubereats.com/orders",
    logo: "/brands/uber-eats.svg",
    labelEn: "Order on Uber Eats",
    labelFr: "Commander sur Uber Eats",
  },
  {
    id: "doordash",
    name: "DoorDash",
    orderingUrl: "",
    supportUrl: "https://help.doordash.com/en-ca/consumers",
    trackingUrl: "https://www.doordash.com/orders/",
    logo: "/brands/doordash.svg",
    labelEn: "Order on DoorDash",
    labelFr: "Commander sur DoorDash",
  },
  {
    id: "skip",
    name: "SkipTheDishes",
    orderingUrl: "",
    supportUrl: "https://www.skipthedishes.com/contact-us",
    trackingUrl: "https://www.skipthedishes.com/account/orders",
    logo: "/brands/skip.svg",
    labelEn: "Order on Skip",
    labelFr: "Commander sur Skip",
  },
];

/**
 * Café Bolon's own destinations. `null` = not confirmed: nothing is shown rather than another brand's link.
 * Store pages on delivery apps come from `src/config/brands.ts`.
 */
export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: null as string | null,
    doorDash: null as string | null,
    skip: null as string | null,
  },
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  legacy: {
    orderOnlineHochelaga: null as string | null,
    yelpMontrealNord: null as string | null,
    trustindexMontrealNord: null as string | null,
    tripadvisorLegacy: null as string | null,
    tooGoodToGoMontrealNord: null as string | null,
    setmoreMontrealNord: null as string | null,
  },
};

/** Brand social profiles safe to publish in structured data (none confirmed yet). */
export const currentBrandSameAs: string[] = [];

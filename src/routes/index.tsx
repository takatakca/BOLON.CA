import { createFileRoute } from "@tanstack/react-router";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { LocationSheet } from "@/components/layout/location-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { Hero } from "@/components/home/hero";
import { MostOrdered } from "@/components/home/most-ordered";
import { OffersGrid } from "@/components/home/offers-grid";
import { CategoryExplorer } from "@/components/home/category-explorer";
import { CartPanel } from "@/components/order/cart-panel";
import { Rewards } from "@/components/home/rewards";
import { DealBanner } from "@/components/marketing/deal-banner";
import { StickyOrderCTA } from "@/components/layout/sticky-order-cta";
import { AccountModule } from "@/components/home/account-module";
import { AppPreview } from "@/components/home/app-preview";
import { GiftCardBlock } from "@/components/home/gift-card-block";
import { OrderYourWay } from "@/components/home/order-your-way";
import { FreshFromPPP } from "@/components/home/fresh-from-ppp";
import { WhatPeopleSay } from "@/components/home/what-people-say";
import { NeedHelp } from "@/components/home/need-help";
import { LocationsSection } from "@/components/home/locations-section";
import { LocationStrip } from "@/components/home/location-strip";
import { StoryBand } from "@/components/home/story-band";
import { PromoTicker } from "@/components/marketing/promo-ticker";
import { FranchiseCareers } from "@/components/home/franchise-careers";
import { OrderSheet } from "@/components/layout/order-sheet";
import { canonicalUrl } from "@/config/site";
import { useBrand } from "@/context/brand";
import { currentBrand, currentOrigin } from "@/lib/brand/current";
import { brandJsonLd } from "@/lib/brand/schema";
import { FranchiseShell } from "@/components/franchise/franchise-shell";
import { BrandStorePage } from "@/components/franchise/brand-store";
import { brandSeo } from "@/lib/brand/facts";

export const Route = createFileRoute("/")({
  head: () => {
    const brand = currentBrand();
    const { title, description } = brandSeo(brand);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:image", content: canonicalUrl("/brand/cafe-glace.webp") },
        { property: "og:url", content: canonicalUrl("/") },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/") }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(brandJsonLd(brand)) }],
    };
  },
  component: Index,
});

function Index() {
  const brand = useBrand();
  if (brand.id !== "bolon") {
    return (
      <FranchiseShell>
        <BrandStorePage brand={brand} origin={currentOrigin()} />
      </FranchiseShell>
    );
  }
  return <PPPIndex />;
}

function PPPIndex() {
  return (
    <div id="top" className="min-h-screen bg-background pb-16 lg:pb-0">
      <PromoTicker />
      <PPPHeader />
      <main>
        <Hero />
        <MostOrdered />
        <OffersGrid />
        <DealBanner />
        <CategoryExplorer />
        <OrderYourWay />
        <Rewards />
        <AccountModule />
        <AppPreview />
        <GiftCardBlock />
        <LocationsSection />
        <LocationStrip />
        <StoryBand />
        <WhatPeopleSay />
        <FreshFromPPP />
        <NeedHelp />
        <FranchiseCareers />
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <StickyOrderCTA />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
      <CartPanel />
    </div>
  );
}

import type { Metadata } from "next";
import { ProviderHeader } from "@/components/providers/ProviderHeader";
import { ProviderHero } from "@/components/providers/ProviderHero";
import { TrustStrip } from "@/components/providers/TrustStrip";
import { AudienceCards } from "@/components/providers/AudienceCards";
import { FeatureGrid } from "@/components/providers/FeatureGrid";
import { ProviderNetworkSection } from "@/components/providers/ProviderNetworkSection";
import { GroupPracticeSection } from "@/components/providers/GroupPracticeSection";
import { SocialProofSection } from "@/components/providers/SocialProofSection";
import { ProductPreviewSection } from "@/components/providers/ProductPreviewSection";
import { HowItWorksSection } from "@/components/providers/HowItWorksSection";
import { FounderSection } from "@/components/providers/FounderSection";
import { FAQSection } from "@/components/providers/FAQSection";
import { FinalCTA } from "@/components/providers/FinalCTA";
import { ProviderFooter } from "@/components/providers/ProviderFooter";

export const metadata: Metadata = {
  title: "For Providers | Pelvic Floor Pro",
  description:
    "Join the Pelvic Floor Pro provider network and help patients get better pelvic health support between visits while growing your practice visibility.",
  openGraph: {
    title: "For Providers | Pelvic Floor Pro",
    description:
      "Join a pelvic health provider network designed to help you support more patients and grow your practice.",
    type: "website",
  },
};

export default function ProvidersPage() {
  return (
    <>
      <ProviderHeader />
      <main>
        <ProviderHero />
        <TrustStrip />
        <AudienceCards />
        <FeatureGrid />
        <ProviderNetworkSection />
        <GroupPracticeSection />
        <SocialProofSection />
        <ProductPreviewSection />
        <HowItWorksSection />
        <FounderSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <ProviderFooter />
    </>
  );
}

import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";
import { CTASection } from "@/components/sections/cta";
import { PricingTable } from "@/components/sections/pricing-table";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent pricing for web development and mobile app development packages.",
};

export default function PricingPage() {
  return (
    <>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              label="Pricing"
              title="Transparent Pricing"
              description="Clear packages for web and mobile. Custom quotes available for complex projects. 50% to start, 50% on delivery."
            />
          </FadeIn>

          <PricingTable title="🌐 Web Development" packages={siteConfig.pricing.web} />
          <PricingTable title="📱 Mobile App Development" packages={siteConfig.pricing.mobile} />
        </div>
      </section>
      <CTASection />
    </>
  );
}

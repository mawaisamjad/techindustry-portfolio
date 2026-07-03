import {
  Smartphone, Zap, DollarSign, Search, Shield, HeartHandshake,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading, GlassCard } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";

const iconMap: Record<string, React.ElementType> = {
  Smartphone, Zap, DollarSign, Search, Shield, HeartHandshake,
};

export function WhyChooseSection() {
  return (
    <section className="py-24 bg-white/[0.01]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Why Me"
            title="Why Clients Choose Me"
            description="One developer for web and mobile — faster delivery, lower cost, consistent quality."
          />
        </FadeIn>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.whyChoose.map((item) => {
            const Icon = iconMap[item.icon] ?? Zap;
            return (
              <StaggerItem key={item.title}>
                <GlassCard>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Icon size={20} />
                  </div>
                  <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-zinc-400">{item.description}</p>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  Globe, Smartphone, Layers, ShoppingCart, Palette, Plug, Rocket, Wrench,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading, GlassCard } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";

const iconMap: Record<string, React.ElementType> = {
  Globe, Smartphone, Layers, ShoppingCart, Palette, Plug, Rocket, Wrench,
};

export function ServicesPreview({ limit }: { limit?: number }) {
  const services = limit ? siteConfig.services.slice(0, limit) : siteConfig.services;

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Services"
            title="What I Can Build For You"
            description="From landing pages to full-stack apps and cross-platform mobile — everything under one roof."
          />
        </FadeIn>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Globe;
            return (
              <StaggerItem key={service.slug}>
                <Link href={`/services/${service.slug}`}>
                  <GlassCard className="group h-full">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400 transition-colors group-hover:from-cyan-500/30 group-hover:to-blue-600/30">
                      <Icon size={22} />
                    </div>
                    <h3 className="mb-2 font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-400">{service.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs text-cyan-400 opacity-0 transition-opacity group-hover:opacity-100">
                      Learn more <ArrowRight size={12} />
                    </span>
                  </GlassCard>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {limit && (
          <FadeIn className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              View all services <ArrowRight size={16} />
            </Link>
          </FadeIn>
        )}
      </div>
    </section>
  );
}

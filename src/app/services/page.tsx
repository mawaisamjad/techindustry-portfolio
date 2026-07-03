import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe, Smartphone, Layers, ShoppingCart, Palette, Plug, Rocket, Wrench, ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading, GlassCard } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Services",
  description: "Web development, mobile apps, full-stack solutions, e-commerce, UI/UX, API integration, and more.",
};

const iconMap: Record<string, React.ElementType> = {
  Globe, Smartphone, Layers, ShoppingCart, Palette, Plug, Rocket, Wrench,
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              label="Services"
              title="Development Services"
              description="End-to-end web and mobile development — from idea to launch and beyond."
            />
          </FadeIn>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2">
            {siteConfig.services.map((service) => {
              const Icon = iconMap[service.icon] ?? Globe;
              return (
                <StaggerItem key={service.slug}>
                  <Link href={`/services/${service.slug}`}>
                    <GlassCard className="group h-full">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400">
                        <Icon size={26} />
                      </div>
                      <h2 className="mb-2 text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                        {service.title}
                      </h2>
                      <p className="mb-4 text-zinc-400">{service.description}</p>
                      <div className="mb-4 flex flex-wrap gap-2">
                        {service.tech.map((t) => (
                          <span key={t} className="rounded-md bg-white/5 px-2 py-1 text-xs text-zinc-400">{t}</span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm text-cyan-400">
                        View details <ArrowRight size={14} />
                      </span>
                    </GlassCard>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
      <CTASection />
    </>
  );
}

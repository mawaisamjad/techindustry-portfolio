import type { Metadata } from "next";
import Image from "next/image";
import { Code2 } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading, GlassCard } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CTASection } from "@/components/sections/cta";
import { GitHubActivity } from "@/components/sections/github-activity";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — Full-Stack Web & Mobile Developer with ${siteConfig.experienceYears} years of experience.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_at_center,var(--hero-glow-1),transparent_70%)] blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-accent-theme/25 shadow-2xl shadow-black/25">
                <Image
                  src="/images/about-workspace.jpg"
                  alt="MacBook on a desk with code on screen in a modern office workspace"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl border border-theme bg-surface/90 px-4 py-3 backdrop-blur-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-accent">
                    <Code2 size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-theme">MacBook · Office workspace</p>
                    <p className="text-xs text-muted-theme">Coding web & mobile products daily</p>
                  </div>
                </div>
              </div>
            </div>

            <FadeIn delay={0.2}>
              <span className="text-sm font-semibold uppercase tracking-widest text-accent-theme">About Me</span>
              <h1 className="mt-2 text-4xl font-bold text-theme sm:text-5xl">{siteConfig.name}</h1>
              <p className="mt-2 text-lg text-accent-theme">{siteConfig.title}</p>
              <p className="mt-6 leading-relaxed text-muted-theme">{siteConfig.bio}</p>
              <p className="mt-4 text-sm text-muted-theme">{siteConfig.location}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading title="What Sets Me Apart" align="left" />
          </FadeIn>
          <StaggerContainer className="grid gap-4 sm:grid-cols-2">
            {siteConfig.highlights.map((h) => (
              <StaggerItem key={h}>
                <div className="flex items-start gap-3">
                  <Check size={18} className="mt-0.5 flex-shrink-0 text-accent-theme" />
                  <span className="text-theme">{h}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-accent-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading title="Tech Stack & Tools" description="Technologies I use to build production-ready products." />
          </FadeIn>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(siteConfig.techStack).map(([category, items]) => (
              <FadeIn key={category}>
                <GlassCard>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent-theme">
                    {category.replace(/([A-Z])/g, " $1").trim()}
                  </h3>
                  <ul className="space-y-2">
                    {items.map((item) => (
                      <li key={item} className="text-sm text-muted-theme">✦ {item}</li>
                    ))}
                  </ul>
                </GlassCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <GitHubActivity />

      <CTASection />
    </>
  );
}

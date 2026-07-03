import { siteConfig } from "@/config/site.config";
import { SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";

export function IndustriesSection() {
  return (
    <section className="py-16 border-y border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Industries"
            title="Industries I Serve"
            align="center"
          />
        </FadeIn>
        <FadeIn>
          <div className="flex flex-wrap justify-center gap-3">
            {siteConfig.industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-cyan-500/30 hover:text-cyan-400"
              >
                {industry}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

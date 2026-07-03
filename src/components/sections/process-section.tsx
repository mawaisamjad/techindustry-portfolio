import {
  Search, ClipboardList, Palette, Code, CheckCircle, Rocket,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";

const iconMap: Record<string, React.ElementType> = {
  Search, ClipboardList, Palette, Code, CheckCircle, Rocket,
};

export function ProcessSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Process"
            title="How I Work"
            description="A proven 6-step process from discovery to launch — transparent, collaborative, and on schedule."
          />
        </FadeIn>

        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-transparent md:block lg:left-1/2" />

          <div className="space-y-8">
            {siteConfig.process.map((step, i) => {
              const Icon = iconMap[step.icon] ?? Search;
              const isEven = i % 2 === 0;

              return (
                <FadeIn key={step.step} delay={i * 0.1}>
                  <div className={`flex flex-col gap-6 md:flex-row md:items-center ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                    <div className={`flex-1 ${isEven ? "lg:text-right" : "lg:text-left"}`}>
                      <div className={`rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm ${isEven ? "lg:ml-auto lg:max-w-md" : "lg:mr-auto lg:max-w-md"}`}>
                        <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                          Step {step.step}
                        </span>
                        <h3 className="mt-1 text-lg font-semibold text-white">{step.title}</h3>
                        <p className="mt-2 text-sm text-zinc-400">{step.description}</p>
                      </div>
                    </div>

                    <div className="relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20 md:mx-8 lg:mx-0">
                      <Icon size={24} className="text-white" />
                    </div>

                    <div className="hidden flex-1 lg:block" />
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

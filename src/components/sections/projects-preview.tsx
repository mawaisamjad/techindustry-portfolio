import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading, GlassCard } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";

export function ProjectsPreview({ featuredOnly = true }: { featuredOnly?: boolean }) {
  const projects = featuredOnly
    ? siteConfig.projects.filter((p) => p.featured)
    : siteConfig.projects;

  return (
    <section className="py-24 bg-white/[0.01]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Portfolio"
            title="Featured Projects"
            description="Real products I've built for clients — from fintech mobile apps to AI-powered platforms."
          />
        </FadeIn>

        <StaggerContainer className="grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <GlassCard className="group flex h-full flex-col">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
                    {project.type}
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-cyan-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="mb-4 flex-1 text-sm text-zinc-400">{project.solution}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2 py-1 text-xs text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1 text-sm text-cyan-400 hover:text-cyan-300"
                >
                  View case study <ArrowRight size={14} />
                </Link>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="mt-10 text-center">
          <Button href="/portfolio" variant="outline">
            View All Projects <ArrowRight size={16} />
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

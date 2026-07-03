import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ExternalLink, Code2, ArrowLeft, Check } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";

export function generateStaticParams() {
  return siteConfig.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = siteConfig.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.solution };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = siteConfig.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <section className="pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <Link href="/portfolio" className="mb-6 inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-cyan-400">
            <ArrowLeft size={14} /> Back to Portfolio
          </Link>
          <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
            {project.type}
          </span>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{project.title}</h1>
        </FadeIn>

        <div className="mt-10 space-y-8">
          <FadeIn delay={0.1}>
            <GlassCard>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-400">Problem</h2>
              <p className="text-zinc-300">{project.problem}</p>
            </GlassCard>
          </FadeIn>

          <FadeIn delay={0.2}>
            <GlassCard>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-400">Solution</h2>
              <p className="text-zinc-300">{project.solution}</p>
            </GlassCard>
          </FadeIn>

          <FadeIn delay={0.3}>
            <GlassCard>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-400">Results</h2>
              <ul className="space-y-2">
                {project.results.map((r) => (
                  <li key={r} className="flex items-center gap-2 text-zinc-300">
                    <Check size={16} className="text-green-400" /> {r}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </FadeIn>

          <FadeIn delay={0.4}>
            <h2 className="mb-3 text-lg font-semibold text-white">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{t}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.5} className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <Button href={project.liveUrl} external size="lg">
                <ExternalLink size={16} /> Live Demo
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} variant="outline" size="lg" external>
                <Code2 size={16} /> GitHub
              </Button>
            )}
            <Button href="/contact" variant="secondary" size="lg">
              Start Similar Project
            </Button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

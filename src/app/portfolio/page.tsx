"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading, GlassCard } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";
import { CTASection } from "@/components/sections/cta";
import { cn } from "@/lib/utils";

const filters = ["all", "web", "mobile", "fullstack"] as const;

export default function PortfolioPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");

  const filtered = siteConfig.projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              label="Portfolio"
              title="My Work"
              description="Real projects — from fintech mobile apps to AI-powered SaaS platforms."
            />
          </FadeIn>

          <FadeIn>
            <div className="mb-10 flex flex-wrap justify-center gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm font-medium capitalize transition-all",
                    filter === f
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                      : "border border-white/10 text-zinc-400 hover:text-white"
                  )}
                >
                  {f === "all" ? "All Projects" : f === "fullstack" ? "Full-Stack" : f}
                </button>
              ))}
            </div>
          </FadeIn>

          <motion.div layout className="grid gap-8 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GlassCard className="group flex h-full flex-col">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400 capitalize">
                        {project.category === "fullstack" ? "full-stack" : project.category}
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-400 hover:text-cyan-400"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                    <h2 className="text-xl font-semibold text-white transition-colors group-hover:text-cyan-400">
                      {project.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-zinc-400">{project.problem}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="rounded-md bg-white/5 px-2 py-1 text-xs text-zinc-400">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-sm text-cyan-400"
                    >
                      Case study <ArrowRight size={14} />
                    </Link>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CTASection />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading, GlassCard } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Blog",
  description: "Development tips, tutorials, and insights on web, mobile, and AI.",
};

export default function BlogPage() {
  return (
    <>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              label="Blog"
              title="Insights & Tutorials"
              description="Tips on web development, mobile apps, and integrating AI into your products."
            />
          </FadeIn>

          <StaggerContainer className="space-y-6">
            {siteConfig.blogPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <Link href={`/blog/${post.slug}`}>
                  <GlassCard className="group">
                    <div className="flex items-center gap-3 text-xs text-zinc-500">
                      <span className="rounded-full bg-cyan-500/10 px-2 py-0.5 text-cyan-400">{post.category}</span>
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                    </div>
                    <h2 className="mt-3 text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-zinc-400">{post.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm text-cyan-400">
                      Read more <ArrowRight size={14} />
                    </span>
                  </GlassCard>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
      <CTASection />
    </>
  );
}

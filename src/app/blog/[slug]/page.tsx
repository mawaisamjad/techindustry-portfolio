import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { FadeIn } from "@/components/ui/motion";

export function generateStaticParams() {
  return siteConfig.blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = siteConfig.blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

const blogContent: Record<string, string> = {
  "why-flutter-for-startups": `Flutter has become the go-to framework for startups that need to ship fast on both iOS and Android. With a single codebase, you cut development time nearly in half compared to building native apps separately.

Key advantages include hot reload for rapid iteration, a rich widget library for beautiful UIs, and strong community support. For MVPs and early-stage products, Flutter delivers production-quality apps in weeks, not months.

At ${siteConfig.name}, I've used Flutter to build apps like Nume Wealth — a fintech platform helping homeowners balance mortgage payments with investing. The result: one codebase, two platforms, faster time-to-market.`,

  "nextjs-seo-guide": `Next.js makes SEO straightforward with built-in metadata API, server-side rendering, and static generation. Here's what matters most:

1. Use the Metadata API for title, description, and Open Graph tags on every page.
2. Generate sitemap.xml and robots.txt automatically.
3. Optimize images with next/image for Core Web Vitals.
4. Use semantic HTML and structured data for rich snippets.
5. Keep page load under 3 seconds — Google rewards fast sites.

I've applied these practices across projects like GenComm AI and PitchPlaylists, helping them rank well and load fast.`,

  "ai-in-portfolio-websites": `Adding an AI chat assistant to your portfolio is easier than ever with Google Gemini's free API tier. Here's how I built mine:

1. Create a free API key at Google AI Studio — no credit card needed.
2. Build a server-side API route in Next.js to keep your key secure.
3. Create a knowledge base with your services, pricing, and FAQ.
4. Add rate limiting to protect your free tier quota.
5. Embed a floating chat widget on every page.

The result: a 24/7 assistant that answers visitor questions about your services, pricing, and process — converting more leads while you sleep.`,
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = siteConfig.blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const content = blogContent[slug] ?? post.excerpt;

  return (
    <article className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <Link href="/blog" className="mb-6 inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-cyan-400">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
          <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">{post.category}</span>
          <h1 className="mt-4 text-4xl font-bold text-white">{post.title}</h1>
          <p className="mt-2 text-sm text-zinc-500">{post.date} · {post.readTime}</p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="prose prose-invert mt-10 max-w-none">
            {content.split("\n\n").map((paragraph, i) => (
              <p key={i} className="mb-4 text-zinc-300 leading-relaxed">{paragraph}</p>
            ))}
          </div>
        </FadeIn>
      </div>
    </article>
  );
}

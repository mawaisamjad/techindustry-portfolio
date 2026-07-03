import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Globe, Smartphone, Layers, ShoppingCart, Palette, Plug, Rocket, Wrench, Check,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";

const iconMap: Record<string, React.ElementType> = {
  Globe, Smartphone, Layers, ShoppingCart, Palette, Plug, Rocket, Wrench,
};

export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return { title: service.title, description: service.description };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon] ?? Globe;

  return (
    <section className="pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400">
            <Icon size={32} />
          </div>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">{service.title}</h1>
          <p className="mt-4 text-lg text-zinc-400">{service.description}</p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <GlassCard className="mt-10">
            <h2 className="mb-4 text-lg font-semibold text-white">What&apos;s Included</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-zinc-300">
                  <Check size={16} className="text-cyan-400" /> {f}
                </li>
              ))}
            </ul>
          </GlassCard>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-8">
            <h2 className="mb-3 text-lg font-semibold text-white">Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {service.tech.map((t) => (
                <span key={t} className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.4} className="mt-10 flex flex-wrap gap-4">
          <Button href="/contact" size="lg">Get a Quote</Button>
          <Button href="/pricing" variant="outline" size="lg">View Pricing</Button>
        </FadeIn>
      </div>
    </section>
  );
}

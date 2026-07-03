"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Package = {
  tier: string;
  price: string;
  features: readonly string[];
  popular?: boolean;
};

export function PricingTable({
  title,
  packages,
}: {
  title: string;
  packages: readonly Package[];
}) {
  return (
    <div className="mb-16">
      <h2 className="mb-8 text-center text-2xl font-bold text-white">{title}</h2>
      <div className="grid gap-6 lg:grid-cols-3">
        {packages.map((pkg, i) => (
          <FadeIn key={pkg.tier} delay={i * 0.1}>
            <GlassCard
              className={cn(
                "relative flex h-full flex-col transition-all duration-300",
                "hover:scale-[1.02] hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10",
                pkg.popular && "border-cyan-500/50 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/20"
              )}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-semibold text-white">{pkg.tier}</h3>
              <p className="mt-2 text-3xl font-bold text-cyan-400">{pkg.price}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {pkg.features.map((f, fi) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: fi * 0.05 }}
                    className="flex items-start gap-2 text-sm text-zinc-300"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: fi * 0.05 + 0.1, type: "spring" }}
                    >
                      <Check size={16} className="mt-0.5 flex-shrink-0 text-cyan-400" />
                    </motion.span>
                    {f}
                  </motion.li>
                ))}
              </ul>
              <Button href="/contact" className="mt-8 w-full" variant={pkg.popular ? "primary" : "outline"}>
                Get Started
              </Button>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

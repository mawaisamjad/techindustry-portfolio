"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white/[0.01]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="FAQ"
            title="Frequently Asked Questions"
            description="Got questions? Here are the most common ones."
          />
        </FadeIn>

        <div className="space-y-3">
          {siteConfig.faq.map((item, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-medium text-white">{item.q}</span>
                  <motion.span animate={{ rotate: open === i ? 180 : 0 }}>
                    <ChevronDown size={18} className="text-zinc-400" />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="border-t border-white/5 px-6 py-4 text-sm text-zinc-400">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";

const words = ["Web Apps", "Mobile Apps", "SaaS Products"];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,var(--hero-glow-1),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_50%,var(--hero-glow-2),transparent)]" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)] opacity-30" />
        <div className="noise absolute inset-0 opacity-[0.03]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center gap-10 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:py-20">
        {/* Copy */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-theme bg-accent-muted px-4 py-1.5 text-sm backdrop-blur-sm"
          >
            <Sparkles size={14} className="text-accent-theme" />
            <span className="text-theme">Full-Stack Developer</span>
            <span className="h-1 w-1 rounded-full bg-muted-theme" />
            <span className="text-emerald-400">Available</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-4xl font-bold leading-[1.08] tracking-tight text-theme sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            I Craft{" "}
            <AnimatedWordCycle words={words} />
            <br />
            <span className="gradient-text-secondary">
              That Drive Real Growth
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-theme sm:text-lg lg:mx-0"
          >
            {siteConfig.tagline}. From fintech mobile apps to AI-powered platforms — I turn ideas into
            production-ready products for startups and businesses worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <Button href="/contact" size="lg" className="w-full sm:w-auto">
              Start Your Project <ArrowUpRight size={18} />
            </Button>
            <Button href="/portfolio" variant="secondary" size="lg" className="w-full sm:w-auto">
              View My Work
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-theme lg:justify-start"
          >
            <span>Or reach me on</span>
            <Link
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              className="text-emerald-500 transition-colors hover:text-emerald-400"
            >
              WhatsApp
            </Link>
            <span>·</span>
            <Link
              href={`mailto:${siteConfig.contact.email}`}
              className="text-accent-theme transition-colors hover:opacity-80"
            >
              Email
            </Link>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-full flex-shrink-0 lg:w-[46%]"
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="flex flex-col items-center gap-1 text-muted-theme"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ArrowRight size={14} className="rotate-90" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function AnimatedWordCycle({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 3000);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <span className="relative inline-flex h-[1.1em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="gradient-text-accent"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

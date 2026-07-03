"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = siteConfig.testimonials.length;

  const next = useCallback(() => setActive((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setActive((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -80) next();
    else if (info.offset.x > 80) prev();
  }

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Testimonials"
            title="What Clients Say"
            description="Real feedback from businesses I've helped grow with web and mobile solutions."
          />
        </FadeIn>

        <FadeIn>
          <div
            className="mx-auto max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative">
              <button
                onClick={prev}
                className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/10 bg-[#0d1424]/90 p-2 text-zinc-400 hover:text-white sm:flex"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={handleDragEnd}
                  className="cursor-grab rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl active:cursor-grabbing sm:p-12"
                >
                  <div className="mb-4 flex justify-center gap-1">
                    {Array.from({ length: siteConfig.testimonials[active].rating }).map((_, i) => (
                      <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-lg italic text-zinc-300 sm:text-xl">
                    &ldquo;{siteConfig.testimonials[active].text}&rdquo;
                  </p>
                  <p className="mt-6 font-semibold text-white">
                    {siteConfig.testimonials[active].name}
                  </p>
                  <p className="text-sm text-zinc-400">{siteConfig.testimonials[active].role}</p>
                </motion.div>
              </AnimatePresence>

              <button
                onClick={next}
                className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/10 bg-[#0d1424]/90 p-2 text-zinc-400 hover:text-white sm:flex"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {siteConfig.testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === active ? "w-8 bg-cyan-400" : "w-2 bg-white/20"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

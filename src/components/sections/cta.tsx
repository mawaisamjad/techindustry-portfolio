import { Rocket } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/motion";

export function CTASection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-purple-600/10 p-12 text-center sm:p-16">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Let&apos;s Build Something Great Together
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-zinc-400">
                Ready to turn your idea into a powerful web or mobile product? Let&apos;s talk about your project.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button href="/contact" size="lg">
                  <Rocket size={18} /> Start Your Project
                </Button>
                <Button
                  href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                  variant="secondary"
                  size="lg"
                  external
                >
                  WhatsApp Me
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

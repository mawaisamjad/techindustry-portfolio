"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionHeading, GlassCard } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  company: z.string().optional(),
  projectType: z.string().min(1, "Select a project type"),
  platform: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  referenceLinks: z.string().max(500).optional(),
  description: z.string().min(10, "Please describe your project (min 10 chars)"),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  async function onSubmit(data: FormData) {
    const parsed = schema.safeParse(data);
    if (!parsed.success) return;

    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed");
      }
      setStatus("success");
      reset();
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const inputClass = "form-input";
  const selectClass = "form-select";
  const textareaClass = "form-textarea";

  return (
    <section className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Contact"
            title="Let's Work Together"
            description="Tell me about your project and I'll get back to you within 24 hours."
          />
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-5">
          <FadeIn className="lg:col-span-2">
            <div className="space-y-6">
              <GlassCard>
                <h3 className="mb-4 font-semibold text-white">Direct Contact</h3>
                <div className="space-y-4 text-sm">
                  <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-zinc-400 hover:text-cyan-400 transition-colors">
                    <Mail size={18} className="text-cyan-400" />
                    {siteConfig.contact.email}
                  </a>
                  <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-3 text-zinc-400 hover:text-cyan-400 transition-colors">
                    <Phone size={18} className="text-cyan-400" />
                    {siteConfig.contact.phone}
                  </a>
                  <a href={`https://wa.me/${siteConfig.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-400 hover:text-green-400 transition-colors">
                    <Phone size={18} className="text-green-400" />
                    WhatsApp Chat
                  </a>
                  <span className="flex items-center gap-3 text-zinc-400">
                    <MapPin size={18} className="text-cyan-400" />
                    {siteConfig.location}
                  </span>
                </div>
              </GlassCard>

              <Button
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%20Muhammad%2C%20I%20have%20a%20project%20idea...`}
                external
                size="lg"
                className="w-full"
              >
                <Phone size={18} /> Chat on WhatsApp
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="lg:col-span-3">
            <GlassCard>
              {status === "success" ? (
                <div className="py-12 text-center">
                  <CheckCircle size={48} className="mx-auto text-green-400" />
                  <h3 className="mt-4 text-xl font-semibold text-white">Message Sent!</h3>
                  <p className="mt-2 text-zinc-400">I&apos;ll get back to you within 24 hours.</p>
                  <Button onClick={() => setStatus("idle")} variant="outline" className="mt-6">
                    Send Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm text-zinc-400">Name *</label>
                      <input {...register("name")} className={inputClass} placeholder="Your name" />
                      {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm text-zinc-400">Email *</label>
                      <input {...register("email")} type="email" className={inputClass} placeholder="you@email.com" />
                      {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm text-zinc-400">Company</label>
                      <input {...register("company")} className={inputClass} placeholder="Company name" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm text-zinc-400">Project Type *</label>
                      <select {...register("projectType")} className={selectClass}>
                        <option value="" className="bg-[#111827] text-zinc-400">Select type</option>
                        <option value="website" className="bg-[#111827] text-white">Website</option>
                        <option value="mobile" className="bg-[#111827] text-white">Mobile App</option>
                        <option value="both" className="bg-[#111827] text-white">Web + Mobile</option>
                        <option value="other" className="bg-[#111827] text-white">Other</option>
                      </select>
                      {errors.projectType && <p className="mt-1 text-xs text-red-400">{errors.projectType.message}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm text-zinc-400">Platform</label>
                      <select {...register("platform")} className={selectClass}>
                        <option value="" className="bg-[#111827] text-zinc-400">Select platform</option>
                        <option value="android" className="bg-[#111827] text-white">Android</option>
                        <option value="ios" className="bg-[#111827] text-white">iOS</option>
                        <option value="both" className="bg-[#111827] text-white">Both</option>
                        <option value="web" className="bg-[#111827] text-white">Web Only</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm text-zinc-400">Budget Range</label>
                      <select {...register("budget")} className={selectClass}>
                        <option value="" className="bg-[#111827] text-zinc-400">Select budget</option>
                        <option value="under-1k" className="bg-[#111827] text-white">Under $1,000</option>
                        <option value="1k-5k" className="bg-[#111827] text-white">$1,000 – $5,000</option>
                        <option value="5k-10k" className="bg-[#111827] text-white">$5,000 – $10,000</option>
                        <option value="10k+" className="bg-[#111827] text-white">$10,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm text-zinc-400">Timeline</label>
                    <input {...register("timeline")} className={inputClass} placeholder="e.g. 4-6 weeks" />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm text-zinc-400">Reference Apps / Websites</label>
                    <input
                      {...register("referenceLinks")}
                      className={inputClass}
                      placeholder="Links to apps or sites you like (optional)"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm text-zinc-400">Project Description *</label>
                    <textarea
                      {...register("description")}
                      rows={5}
                      className={textareaClass}
                      placeholder="Describe your project, goals, and any reference apps/websites..."
                    />
                    {errors.description && <p className="mt-1 text-xs text-red-400">{errors.description.message}</p>}
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-400">{errorMsg || "Something went wrong. Please try WhatsApp or email."}</p>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
                    {status === "loading" ? (
                      <><Loader2 size={18} className="animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={18} /> Send Inquiry</>
                    )}
                  </Button>
                </form>
              )}
            </GlassCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

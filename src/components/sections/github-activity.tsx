"use client";

import dynamic from "next/dynamic";
import { FadeIn } from "@/components/ui/motion";
import { GlassCard } from "@/components/ui/section";
import { siteConfig } from "@/config/site.config";

const GitHubCalendar = dynamic(() => import("react-github-calendar").then((m) => m.GitHubCalendar), {
  ssr: false,
  loading: () => (
    <div className="flex h-32 items-center justify-center text-sm text-zinc-500">Loading activity...</div>
  ),
});

export function GitHubActivity() {
  const username = siteConfig.social.github.replace(/\/$/, "").split("/").pop() ?? "mawaisamjad";

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <GlassCard className="overflow-x-auto">
            <h2 className="mb-2 text-xl font-semibold text-white">GitHub Activity</h2>
            <p className="mb-6 text-sm text-zinc-400">
              Consistent coding activity on{" "}
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline"
              >
                @{username}
              </a>
            </p>
            <div className="github-calendar flex justify-center [&_.react-activity-calendar]:text-xs">
              <GitHubCalendar
                username={username}
                colorScheme="dark"
                fontSize={12}
                blockSize={11}
                blockMargin={3}
                theme={{
                  dark: ["#0d1424", "#0e4429", "#006d32", "#26a641", "#39d353"],
                }}
              />
            </div>
          </GlassCard>
        </FadeIn>
      </div>
    </section>
  );
}

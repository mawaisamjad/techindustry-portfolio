"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Palette, Check } from "lucide-react";
import { themes, type ThemeId } from "@/config/themes.config";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const active = (resolvedTheme ?? theme ?? "midnight") as ThemeId;
  const current = themes.find((t) => t.id === active) ?? themes[0];

  if (!mounted) {
    return (
      <button
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg border border-theme bg-surface text-muted-theme",
          className
        )}
        aria-label="Theme picker"
        suppressHydrationWarning
      >
        <Palette size={18} />
      </button>
    );
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex h-9 items-center gap-2 rounded-lg border border-theme bg-surface px-2.5 text-muted-theme transition-colors hover:text-accent-theme sm:px-3"
        aria-label="Theme picker"
        aria-expanded={open}
        suppressHydrationWarning
      >
        <span
          className="h-4 w-4 shrink-0 rounded-full border border-theme ring-2 ring-offset-1 ring-offset-[var(--background)]"
          style={{ backgroundColor: current.swatch }}
        />
        <Palette size={16} className="hidden sm:block" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-theme bg-surface p-3 shadow-2xl shadow-black/20">
          <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-theme">
            7 Themes
          </p>
          <div className="grid grid-cols-1 gap-1">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                  active === t.id
                    ? "bg-accent-muted text-accent-theme"
                    : "text-theme hover:bg-surface-elevated"
                )}
              >
                <span
                  className="h-6 w-6 shrink-0 rounded-full border border-theme"
                  style={{ backgroundColor: t.swatch }}
                />
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-medium">{t.label}</span>
                  <span className="block truncate text-xs text-muted-theme">{t.description}</span>
                </span>
                {active === t.id && <Check size={16} className="shrink-0 text-accent-theme" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

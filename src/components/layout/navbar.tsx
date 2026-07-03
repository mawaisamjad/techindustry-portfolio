"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="nav-header fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <Image
            src="/images/logo.png"
            alt={siteConfig.brand}
            width={48}
            height={48}
            className="h-11 w-11 object-contain sm:h-12 sm:w-12"
            priority
          />
          <span className="font-semibold text-theme transition-colors group-hover:text-accent-theme">
            {siteConfig.brand}
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative px-3 py-2 text-sm font-medium transition-colors",
                pathname === item.href ? "text-accent-theme" : "text-muted-theme hover:text-theme"
              )}
            >
              {item.label}
              {pathname === item.href && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-x-3 -bottom-px h-px bg-[var(--accent)]"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle className="hidden sm:flex" />
          <a
            href="/Muhammad_Awais_Resume.pdf"
            download="Muhammad_Awais_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-lg border border-theme px-3 py-2 text-sm text-muted-theme transition-colors hover:border-accent-theme hover:text-accent-theme md:inline-flex"
          >
            <Download size={16} /> Resume
          </a>
          <Button href="/contact" size="sm" className="hidden sm:inline-flex">
            Start Project
          </Button>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-theme text-muted-theme lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-subtle-theme bg-surface backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              <ThemeToggle className="mb-2 sm:hidden" />
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-accent-muted text-accent-theme"
                      : "text-muted-theme hover:bg-accent-muted hover:text-theme"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Button href="/contact" className="mt-2 w-full">
                Start Project
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

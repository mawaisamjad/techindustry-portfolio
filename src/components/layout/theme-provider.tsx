"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { themeIds } from "@/config/themes.config";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="midnight"
      themes={themeIds}
      enableSystem={false}
      storageKey="portfolio-theme"
    >
      {children}
    </NextThemesProvider>
  );
}

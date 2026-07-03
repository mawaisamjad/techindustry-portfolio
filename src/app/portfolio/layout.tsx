import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Featured projects by Muhammad Awais — Nume Wealth, GenComm AI, PitchPlaylists, and more.",
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}

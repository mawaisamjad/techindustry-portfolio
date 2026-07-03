import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Muhammad Awais for web and mobile development projects.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

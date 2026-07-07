import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/components/chat/chat-widget";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { siteConfig } from "@/config/site.config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brand} | Web & Mobile Developer`,
    template: `%s | ${siteConfig.brand}`,
  },
  description: siteConfig.headline,
  keywords: [
    "web developer",
    "mobile app developer",
    "Flutter developer",
    "Next.js developer",
    "full-stack developer",
    "Lahore Pakistan",
    "techindustry",
    "Muhammad Awais",
  ],
  authors: [{ name: siteConfig.name }],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: `${siteConfig.brand} | Web & Mobile Developer`,
    description: siteConfig.tagline,
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/logo.png", width: 768, height: 1024, alt: siteConfig.brand }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand} | Web & Mobile Developer`,
    description: siteConfig.tagline,
    images: ["/images/logo.png"],
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://awaisamjad.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="midnight" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-theme text-theme antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppFloat />
            <ChatWidget />
          </SmoothScrollProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Code2, Briefcase, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-subtle-theme bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt={siteConfig.brand}
                width={44}
                height={44}
                className="h-10 w-10 object-contain sm:h-11 sm:w-11"
              />
              <span className="font-semibold text-theme">{siteConfig.brand}</span>
            </div>
            <p className="mb-6 max-w-md text-sm text-muted-theme">{siteConfig.tagline}</p>
            <div className="flex flex-col gap-2 text-sm text-muted-theme">
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 transition-colors hover:text-accent-theme">
                <Mail size={14} /> {siteConfig.contact.email}
              </a>
              <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2 transition-colors hover:text-accent-theme">
                <Phone size={14} /> {siteConfig.contact.phone}
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={14} /> {siteConfig.location}
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-theme">Quick Links</h3>
            <ul className="space-y-2">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted-theme transition-colors hover:text-accent-theme">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-theme">Connect</h3>
            <div className="flex gap-3">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-theme text-muted-theme transition-colors hover:border-accent-theme hover:text-accent-theme"
              >
                <Code2 size={18} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-theme text-muted-theme transition-colors hover:border-accent-theme hover:text-accent-theme"
              >
                <Briefcase size={18} />
              </a>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-theme text-muted-theme transition-colors hover:border-green-500/50 hover:text-green-500"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-subtle-theme pt-8 sm:flex-row">
          <p className="text-sm text-muted-theme">
            © {year} {siteConfig.brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

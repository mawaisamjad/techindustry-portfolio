import { siteConfig } from "@/config/site.config";

export function buildKnowledgeBase(): string {
  const services = siteConfig.services
    .map((s) => `- ${s.title}: ${s.short} (Tech: ${s.tech.join(", ")})`)
    .join("\n");

  const projects = siteConfig.projects
    .map((p) => `- ${p.title} (${p.type}): ${p.solution}${p.liveUrl ? ` Live: ${p.liveUrl}` : ""}`)
    .join("\n");

  const webPricing = siteConfig.pricing.web
    .map((p) => `- ${p.tier}: ${p.price}`)
    .join("\n");

  const mobilePricing = siteConfig.pricing.mobile
    .map((p) => `- ${p.tier}: ${p.price}`)
    .join("\n");

  const faq = siteConfig.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");

  const process = siteConfig.process
    .map((p) => `${p.step}. ${p.title}: ${p.description}`)
    .join("\n");

  return `
DEVELOPER PROFILE:
Name: ${siteConfig.name}
Title: ${siteConfig.title}
Location: ${siteConfig.location}
Experience: ${siteConfig.experienceYears} years
Email: ${siteConfig.contact.email}
Phone/WhatsApp: ${siteConfig.contact.phone}
GitHub: ${siteConfig.social.github}
LinkedIn: ${siteConfig.social.linkedin}

SERVICES:
${services}

PORTFOLIO PROJECTS:
${projects}

WEB DEVELOPMENT PRICING:
${webPricing}

MOBILE APP PRICING:
${mobilePricing}

DEVELOPMENT PROCESS:
${process}

FAQ:
${faq}

INDUSTRIES SERVED: ${siteConfig.industries.join(", ")}
`.trim();
}

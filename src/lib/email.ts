import { Resend } from "resend";

export type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  platform?: string;
  budget?: string;
  timeline?: string;
  referenceLinks?: string;
  description: string;
};

const labels: Record<string, string> = {
  website: "Website",
  mobile: "Mobile App",
  both: "Web + Mobile",
  other: "Other",
  android: "Android",
  ios: "iOS",
  web: "Web Only",
  "under-1k": "Under $1,000",
  "1k-5k": "$1,000 – $5,000",
  "5k-10k": "$5,000 – $10,000",
  "10k+": "$10,000+",
};

function label(value?: string) {
  if (!value) return "—";
  return labels[value] ?? value;
}

function buildHtml(data: ContactPayload) {
  return `
    <h2>New Portfolio Inquiry</h2>
    <table style="border-collapse:collapse;width:100%;max-width:600px">
      <tr><td style="padding:8px 0;color:#666"><strong>Name</strong></td><td>${data.name}</td></tr>
      <tr><td style="padding:8px 0;color:#666"><strong>Email</strong></td><td><a href="mailto:${data.email}">${data.email}</a></td></tr>
      <tr><td style="padding:8px 0;color:#666"><strong>Company</strong></td><td>${data.company || "—"}</td></tr>
      <tr><td style="padding:8px 0;color:#666"><strong>Project Type</strong></td><td>${label(data.projectType)}</td></tr>
      <tr><td style="padding:8px 0;color:#666"><strong>Platform</strong></td><td>${label(data.platform)}</td></tr>
      <tr><td style="padding:8px 0;color:#666"><strong>Budget</strong></td><td>${label(data.budget)}</td></tr>
      <tr><td style="padding:8px 0;color:#666"><strong>Timeline</strong></td><td>${data.timeline || "—"}</td></tr>
      <tr><td style="padding:8px 0;color:#666"><strong>References</strong></td><td>${data.referenceLinks || "—"}</td></tr>
    </table>
    <h3>Project Description</h3>
    <p style="white-space:pre-wrap;line-height:1.6">${data.description}</p>
  `;
}

export async function sendContactEmail(data: ContactPayload): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL ?? "get.awaisamjad@gmail.com";
  const from = process.env.RESEND_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey) {
    return { ok: false, error: "RESEND_API_KEY is not configured" };
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: data.email,
    subject: `New Project Inquiry — ${data.name}`,
    html: buildHtml(data),
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  return { ok: true };
}

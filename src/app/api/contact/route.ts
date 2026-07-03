import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendContactEmail } from "@/lib/email";

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  company: z.string().max(100).optional(),
  projectType: z.string().min(1),
  platform: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  referenceLinks: z.string().max(500).optional(),
  description: z.string().min(10).max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Please fill all required fields correctly." }, { status: 400 });
    }

    const result = await sendContactEmail(parsed.data);

    if (!result.ok) {
      console.error("Contact email failed:", result.error);
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please contact via WhatsApp or email directly.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ success: true, message: "Thank you! I'll get back to you within 24 hours." });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try WhatsApp or email." }, { status: 500 });
  }
}

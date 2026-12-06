import { NextResponse } from "next/server";
import { z } from "zod";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone number."),
  companyName: z.string().trim().optional().default(""),
  serviceRequired: z.string().trim().min(1, "Please select a service."),
  projectBudget: z.string().trim().optional().default(""),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please provide a project description (20+ characters)."),
  expectedTimeline: z.string().trim().optional().default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message ?? "Invalid enquiry data." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const formspreeEndpoint =
      process.env.FORMSPREE_ENDPOINT ??
      (process.env.FORMSPREE_FORM_ID
        ? `https://formspree.io/f/${process.env.FORMSPREE_FORM_ID}`
        : null);

    if (!formspreeEndpoint) {
      return NextResponse.json(
        {
          error:
            "Formspree is not configured yet. Add FORMSPREE_ENDPOINT to your environment variables, or reach us directly via WhatsApp.",
        },
        { status: 503 }
      );
    }

    // Forward structured enquiry to Formspree
    const formspreeRes = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        company: data.companyName || "Not provided",
        service: data.serviceRequired,
        budget: data.projectBudget || "Not specified",
        timeline: data.expectedTimeline || "Not specified",
        message: data.projectDescription,
        _subject: `New Techify Project Enquiry: ${data.serviceRequired} (${data.fullName})`,
      }),
    });

    if (!formspreeRes.ok) {
      const errData = await formspreeRes.json().catch(() => ({}));
      return NextResponse.json(
        {
          error:
            errData?.errors?.[0]?.message ??
            errData?.error ??
            "Could not deliver enquiry via Formspree. Please try again or use WhatsApp.",
        },
        { status: 502 }
      );
    }

    // Optionally persist to PostgreSQL if DATABASE_URL is configured
    if (process.env.DATABASE_URL) {
      try {
        const { prisma } = await import("@/lib/prisma");
        await prisma.enquiry.create({
          data: {
            fullName: data.fullName,
            email: data.email,
            phone: data.phone,
            companyName: data.companyName || null,
            serviceRequired: data.serviceRequired,
            projectBudget: data.projectBudget || null,
            projectDescription: data.projectDescription,
            expectedTimeline: data.expectedTimeline || null,
          },
        });
      } catch (dbErr) {
        console.error("Optional DB enquiry log failed:", dbErr);
      }
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

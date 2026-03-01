import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, organization, role, email, reason, message } = body;

    if (!name || !email) {
      return NextResponse.json(
        { success: false, message: "Missing required fields (name, email)" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set");
      return NextResponse.json(
        { success: false, message: "Server configuration error" },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const org = organization || "—";
    const roleStr = role || "—";
    const reasonStr = reason || "General inquiry";
    const isInvestor = reasonStr.toLowerCase().includes("investment");
    const subject = isInvestor
      ? `Investor Deck Request — ${name} (${org})`
      : `Contact form — ${name}${org !== "—" ? ` (${org})` : ""}`;

    const html = `
      <h2>${isInvestor ? "Investor Deck Request" : "Website contact"}</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Organization:</strong> ${escapeHtml(org)}</p>
      <p><strong>Role:</strong> ${escapeHtml(roleStr)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Reason / Inquiry type:</strong> ${escapeHtml(reasonStr)}</p>
      ${message ? `<p><strong>Message:</strong><br/>${escapeHtml(message)}</p>` : ""}
      <hr/>
      <p><em>Sent from Arbell Energy website contact form</em></p>
    `;

    const { error } = await resend.emails.send({
      from: "Arbell Energy Website <onboarding@resend.dev>",
      to: ["lior@arbellenergy.com"],
      replyTo: email,
      subject,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "We'll be in touch within 24 hours.",
    });
  } catch (e) {
    console.error("Contact API error:", e);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

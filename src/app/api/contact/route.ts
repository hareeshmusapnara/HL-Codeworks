import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: process.env.FROM_EMAIL as string,
      to: process.env.TO_EMAIL as string,
      replyTo: email,
      subject: `[HL Codeworks] New Enquiry: ${subject}`,
      html: `
        <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#0f0f1a;color:#ffffff;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <div style="background:linear-gradient(135deg,#3b82f6,#8b5cf6);padding:32px 40px;">
            <h1 style="margin:0;font-size:24px;font-weight:800;color:#fff;">HL Codeworks</h1>
            <p style="margin:6px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">New Contact Form Submission</p>
          </div>

          <!-- Body -->
          <div style="padding:36px 40px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);width:130px;">
                  <span style="color:#94a3b8;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">From</span>
                </td>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
                  <span style="color:#fff;font-size:15px;font-weight:500;">${name}</span>
                </td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
                  <span style="color:#94a3b8;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Email</span>
                </td>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
                  <a href="mailto:${email}" style="color:#60a5fa;font-size:15px;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
                  <span style="color:#94a3b8;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Service</span>
                </td>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
                  <span style="background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:#fff;font-size:12px;font-weight:600;padding:4px 12px;border-radius:20px;">${subject}</span>
                </td>
              </tr>
            </table>

            <div style="margin-top:28px;">
              <p style="color:#94a3b8;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 12px;">Message</p>
              <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:20px;">
                <p style="color:#e2e8f0;font-size:15px;line-height:1.7;margin:0;">${message.replace(/\n/g, "<br/>")}</p>
              </div>
            </div>

            <div style="margin-top:32px;text-align:center;">
              <a href="mailto:${email}" style="display:inline-block;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:#fff;font-weight:700;font-size:14px;padding:14px 32px;border-radius:50px;text-decoration:none;">
                Reply to ${name}
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="padding:20px 40px;border-top:1px solid rgba(255,255,255,0.08);text-align:center;">
            <p style="color:#475569;font-size:12px;margin:0;">This message was sent via the contact form on <strong style="color:#64748b;">hlcodeworks.com</strong></p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

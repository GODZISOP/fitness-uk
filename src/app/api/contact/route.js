import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { saveSubscriber } from "@/lib/subscribers";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "worldfitnesszone@consultant.com",
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      text: `You have received a new message from your website's contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    };

    await transporter.sendMail(mailOptions);

    try {
      await saveSubscriber({ email, name, source: "contact_form" });
    } catch {
      // Never block contact confirmation
    }

    const safeName = escapeHtml(name);
    const safeMessage = escapeHtml(message);

    // Send automatic branded confirmation email to the user
    await transporter.sendMail({
      from: `"World Fitness Zone" <${process.env.EMAIL_USER}>`,
      to: email,
      replyTo: "worldfitnesszone@consultant.com",
      subject: "We Received Your Request — World Fitness Zone",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <div style="background:#071A2B;color:#ffffff;padding:24px 28px;">
            <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;">World Fitness Zone • Request Confirmed</div>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">We&apos;ve Received Your Request, ${safeName}!</h1>
          </div>
          <div style="padding:24px 28px;line-height:1.6;">
            <p>Thank you for reaching out to <strong>World Fitness Zone</strong>. Our team has received your inquiry and Coach James or a member of our coaching team will get back to you shortly.</p>
            <div style="background:#F7F9FC;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px;margin:18px 0;">
              <div style="font-size:12px;font-weight:700;color:#64748b;text-transform:uppercase;margin-bottom:6px;">Your Message Summary</div>
              <p style="margin:0;color:#334155;white-space:pre-line;">${safeMessage}</p>
            </div>
            <p>Need faster assistance? Reply directly to this email or WhatsApp Coach James at <strong>+44 7776899913</strong>.</p>
            <p style="margin-top:20px;color:#475467;font-size:14px;">Stay strong,<br/><strong>World Fitness Zone Team</strong> &bull; London, UK (Est. 2007)</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}

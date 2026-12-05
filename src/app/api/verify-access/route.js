import { createHmac, randomInt, timingSafeEqual } from "crypto";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { saveSubscriber } from "@/lib/subscribers";

function getSecret() {
  return process.env.OTP_SECRET || process.env.EMAIL_PASS || "wfz-otp-fallback-key";
}

function createTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: { rejectUnauthorized: false },
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function signPayload(payloadObj) {
  const encoded = Buffer.from(JSON.stringify(payloadObj), "utf8").toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(encoded).digest("hex");
  return `${encoded}.${sig}`;
}

function verifyToken(token) {
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = createHmac("sha256", getSecret()).update(encoded).digest("hex");
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { action = "send", name = "", email = "", phone = "", tool = "WFZ Tool", code = "", token = "" } = body || {};

    if (action === "verify") {
      const cleanEmail = String(email || "").trim().toLowerCase();
      const cleanCode = String(code || "").trim();

      if (!cleanCode || !token) {
        return NextResponse.json({ error: "Please enter the 6-digit code sent to your email." }, { status: 400 });
      }

      const payload = verifyToken(token);
      if (!payload) {
        return NextResponse.json({ error: "Invalid verification token. Please request a new code." }, { status: 400 });
      }

      if (Date.now() > Number(payload.exp || 0)) {
        return NextResponse.json({ error: "Your access code has expired. Please request a new one." }, { status: 400 });
      }

      if (payload.email !== cleanEmail || String(payload.code) !== cleanCode) {
        return NextResponse.json({ error: "Incorrect access code. Please check your inbox and try again." }, { status: 400 });
      }

      // Send automatic confirmation email to user acknowledging their unlocked access & team receipt
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        try {
          const transporter = createTransporter();
          await transporter.sendMail({
            from: `"World Fitness Zone" <${process.env.EMAIL_USER}>`,
            to: payload.email,
            replyTo: "worldfitnesszone@consultant.com",
            subject: "Access Unlocked & Request Received — World Fitness Zone",
            html: `
              <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
                <div style="background:#071A2B;color:#ffffff;padding:22px 26px;">
                  <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;">World Fitness Zone • Access Confirmed</div>
                  <h1 style="margin:8px 0 0;font-size:21px;">Welcome, ${escapeHtml(payload.name || "Member")}!</h1>
                </div>
                <div style="padding:24px 26px;line-height:1.6;">
                  <p>Your access to our interactive <strong>Protein Calculator &amp; Training Split Quiz</strong> is now unlocked.</p>
                  <div style="background:#EAF2FF;border-left:4px solid #155EEF;border-radius:10px;padding:14px 16px;margin:18px 0;">
                    <strong>We&apos;ve Received Your Request:</strong> Our team at World Fitness Zone has received your details and will send helpful program guidance your way.
                  </div>
                  <p style="font-size:14px;color:#475467;">Have questions or want personal coaching? Reply directly to this email or WhatsApp Coach James at <strong>+44 7776899913</strong>.</p>
                </div>
              </div>
            `,
          });
        } catch {
          // Non-blocking: verification succeeds even if follow-up email fails
        }
      }

      return NextResponse.json(
        {
          verified: true,
          name: payload.name || "Member",
          email: payload.email,
        },
        { status: 200 }
      );
    }

    // Action: "send"
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(name || "").trim();

    if (!cleanName) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const generatedCode = String(randomInt(100000, 999999));
    const signedToken = signPayload({
      email: cleanEmail,
      name: cleanName,
      code: generatedCode,
      exp: Date.now() + 15 * 60 * 1000, // 15 minutes
    });

    const transporter = createTransporter();

    // 1. Send verification code to the visitor
    await transporter.sendMail({
      from: `"World Fitness Zone" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      replyTo: "worldfitnesszone@consultant.com",
      subject: `Your Access Code: ${generatedCode} — World Fitness Zone`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <div style="background:#071A2B;color:#ffffff;padding:22px 26px;">
            <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;">World Fitness Zone • Access Verification</div>
            <h1 style="margin:8px 0 0;font-size:21px;">Unlock Your ${escapeHtml(tool)}</h1>
          </div>
          <div style="padding:24px 26px;line-height:1.6;">
            <p>Hi ${escapeHtml(cleanName)},</p>
            <p>Enter the 6-digit verification code below on the website to unlock instant access to our <strong>${escapeHtml(tool)}</strong>:</p>
            <div style="background:#F7F9FC;border:2px dashed #155EEF;border-radius:12px;padding:18px;text-align:center;margin:20px 0;">
              <div style="font-size:34px;font-weight:900;letter-spacing:8px;color:#071A2B;font-family:monospace;">${generatedCode}</div>
              <div style="font-size:12px;color:#64748b;margin-top:6px;">Valid for 15 minutes</div>
            </div>
            <p style="font-size:14px;color:#475467;">Our coaching team has received your request and is ready to help. Questions about your fitness goals? Reply directly to this email or WhatsApp Coach James at <strong>+44 7776899913</strong>.</p>
          </div>
        </div>
      `,
    });

    // 2. Notify Coach James's inbox
    await transporter.sendMail({
      from: `"World Fitness Zone Website" <${process.env.EMAIL_USER}>`,
      to: "worldfitnesszone@consultant.com",
      replyTo: cleanEmail,
      subject: `[WFZ Tool Access Request: ${tool}] ${cleanName} (${cleanEmail})`,
      text: `A visitor requested an OTP access code to use ${tool}.\n\nName: ${cleanName}\nEmail: ${cleanEmail}${phone ? `\nPhone/WhatsApp: ${phone}` : ""}`,
    });

    // 3. Save subscriber for automated weekly coaching emails
    try {
      await saveSubscriber({ email: cleanEmail, name: cleanName, source: `tool_otp_${tool}` });
    } catch {
      // Ignore subscriber fallback error
    }

    return NextResponse.json(
      {
        success: true,
        token: signedToken,
        message: "Verification code sent! Check your inbox (and spam folder just in case).",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Verify access error:", error);
    return NextResponse.json(
      { error: "Could not send verification code right now. Please try again." },
      { status: 500 }
    );
  }
}

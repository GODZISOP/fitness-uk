import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { getActiveSubscribers, unsubscribeEmail } from "@/lib/subscribers";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.worldfitnesszone.co.uk";

const WEEKLY_CAMPAIGNS = [
  {
    subject: "Why Most Diets Fail (And How to Reset Your Eating Habits in 13 Weeks)",
    headline: "Reset Your Eating Habits — Without Starving Yourself",
    body: `
      <p>Most people don&apos;t fail because they lack willpower. They fail because their daily eating habits were never reset around real, sustainable whole foods.</p>
      <p>Inside our <strong>13-Week Transformation (Tier 3 VIP)</strong> and <strong>12-Week &ldquo;20-Year Evolution&rdquo; Blueprint</strong>, we rebuild your nutrition step by step so you drop stubborn fat, protect your joints, and keep your energy high all week.</p>
      <ul>
        <li>Monthly-reviewed custom meal plan (never go hungry)</li>
        <li>Progressive strength training built for real life</li>
        <li>24-hour coaching support + form checks</li>
      </ul>
    `,
    ctaText: "Explore Our Meal Plans & Tier 3 Coaching →",
    ctaUrl: `${SITE_URL}/meal-plans`,
  },
  {
    subject: "Stop Training Like You're 22 — Build Lasting Strength After 40",
    headline: "The 12-Week '20-Year Evolution' Strength & Mobility Blueprint",
    body: `
      <p>Punishing 6-day bootcamps and endless cardio only leave your knees and lower back aching. Real transformation comes from intelligent progressive overload and joint-friendly biomechanics.</p>
      <p>In just 3–4 focused 45-minute sessions a week, you can sculpt lean muscle, tighten your midsection, and feel unstoppable.</p>
      <ul>
        <li>Complete 12-Week Gym &amp; Home Program (One-Time £299)</li>
        <li>Official WFZ Visual Workout Card Deck</li>
        <li>Private Video Form Checks &amp; 30-Day Money-Back Guarantee</li>
      </ul>
    `,
    ctaText: "View the 12-Week Blueprint →",
    ctaUrl: `${SITE_URL}/blueprint`,
  },
  {
    subject: "Are You Eating Enough Protein? Check Your Numbers Free",
    headline: "Your Weekly Nutrition & Training Check-In",
    body: `
      <p>One of the fastest ways to boost metabolism, tone muscle, and stop evening cravings is hitting your daily protein anchor consistently.</p>
      <p>Log back into our verified member tools anytime to recalculate your targets or try this week&apos;s fresh AI-updated Training Split Quiz:</p>
      <ul>
        <li><strong>Over-40 Protein &amp; Calorie Calculator</strong> — exact daily macros in 30 seconds</li>
        <li><strong>60-Second Training Split Quiz</strong> — refreshed every week</li>
        <li><strong>Free Consultation</strong> — speak directly with Coach James about your goals</li>
      </ul>
    `,
    ctaText: "Open Protein Calculator →",
    ctaUrl: `${SITE_URL}/protein-calculator-women-over-40`,
  },
  {
    subject: "Real Clients, Real Results — Ready for Your Turn?",
    headline: "20 Years. No Shortcuts. Just Evolution.",
    body: `
      <p>Every week, busy men and women across London and the UK prove that consistent structure beats quick fixes every single time.</p>
      <p>Whether you want 1-on-1 gym coaching with Coach James (Tier 2 &amp; Tier 3) or our structured 12-Week Blueprint, your transformation starts with one clear decision.</p>
    `,
    ctaText: "See Real Client Transformations →",
    ctaUrl: `${SITE_URL}/transformations`,
  },
];

function getIsoWeekNumber(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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

export async function GET(req) {
  const { searchParams } = new URL(req.url);

  const unsub = searchParams.get("unsubscribe");
  if (unsub) {
    await unsubscribeEmail(unsub);
    return new NextResponse(
      `<html><body style="font-family:Arial,sans-serif;text-align:center;padding:60px 20px;color:#071a2b;">
        <h2>You have been unsubscribed</h2>
        <p>You will no longer receive weekly program emails from World Fitness Zone.</p>
        <a href="${SITE_URL}" style="color:#155eef;font-weight:700;">Return to World Fitness Zone</a>
      </body></html>`,
      { status: 200, headers: { "Content-Type": "text/html" } }
    );
  }

  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.get("authorization");
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return NextResponse.json({ error: "Email credentials not configured." }, { status: 500 });
  }

  try {
    const subscribers = await getActiveSubscribers();
    if (!subscribers.length) {
      return NextResponse.json({ success: true, sent: 0, message: "No active subscribers yet." });
    }

    const weekNum = getIsoWeekNumber();
    const campaign = WEEKLY_CAMPAIGNS[weekNum % WEEKLY_CAMPAIGNS.length];
    const transporter = createTransporter();

    let sent = 0;
    let failed = 0;

    for (const sub of subscribers) {
      try {
        const safeName = escapeHtml(sub.name || "Friend");
        const unsubLink = `${SITE_URL}/api/weekly-email?unsubscribe=${encodeURIComponent(sub.email)}`;

        await transporter.sendMail({
          from: `"World Fitness Zone" <${process.env.EMAIL_USER}>`,
          to: sub.email,
          replyTo: "worldfitnesszone@consultant.com",
          subject: campaign.subject,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
              <div style="background:#071A2B;color:#ffffff;padding:24px 28px;">
                <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;">World Fitness Zone • Weekly Coaching Update</div>
                <h1 style="margin:8px 0 0;font-size:21px;line-height:1.3;">${campaign.headline}</h1>
              </div>
              <div style="padding:24px 28px;line-height:1.65;">
                <p>Hi ${safeName},</p>
                ${campaign.body}
                <div style="margin:24px 0;">
                  <a href="${campaign.ctaUrl}" style="display:inline-block;background:#FFC928;color:#071A2B;font-weight:800;padding:13px 22px;border-radius:10px;text-decoration:none;">
                    ${campaign.ctaText}
                  </a>
                </div>
                <p style="font-size:14px;color:#475467;">
                  Have a question? Just reply directly to this email or WhatsApp Coach James at <strong>+44 7776899913</strong>.
                </p>
                <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />
                <p style="font-size:12px;color:#94a3b8;text-align:center;">
                  World Fitness Zone • London, UK (Est. 2007)<br/>
                  <a href="${unsubLink}" style="color:#64748b;">Unsubscribe from weekly updates</a>
                </p>
              </div>
            </div>
          `,
        });
        sent += 1;
      } catch (err) {
        console.error(`Weekly email failed for ${sub.email}:`, err?.message);
        failed += 1;
      }
    }

    return NextResponse.json({
      success: true,
      weekNum,
      campaign: campaign.subject,
      totalSubscribers: subscribers.length,
      sent,
      failed,
    });
  } catch (error) {
    console.error("Weekly email cron error:", error);
    return NextResponse.json({ error: "Failed to run weekly campaign." }, { status: 500 });
  }
}

import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { saveSubscriber } from "@/lib/subscribers";

function createTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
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

const TEAM_RECEIVED_FOOTER = `
  <div style="margin-top:22px;background:#EAF2FF;border-left:4px solid #155EEF;border-radius:10px;padding:14px 16px;font-size:13.5px;line-height:1.55;color:#071A2B;">
    <strong>Request Received by World Fitness Zone:</strong> Our coaching team has received your submission and details. Coach James or a team member will review them and reach out to you shortly.<br/>
    Need anything faster? Reply directly to this email or WhatsApp us on <strong>+44 7776899913</strong>.
  </div>
`;

function withTeamConfirmation(mail) {
  // Inject before the final closing wrapper divs of the email card
  const idx = mail.html.lastIndexOf("</div>\n        </div>");
  const idxCompact = mail.html.lastIndexOf("</div>\n      </div>");
  const targetIdx = idx !== -1 ? idx : idxCompact;
  if (targetIdx !== -1) {
    return {
      ...mail,
      html: mail.html.slice(0, targetIdx) + TEAM_RECEIVED_FOOTER + mail.html.slice(targetIdx),
    };
  }
  return { ...mail, html: mail.html + TEAM_RECEIVED_FOOTER };
}

function buildUserEmailContent({ type, name, payload }) {
  const safeName = escapeHtml(name || "Friend");

  if (type === "protein_calculator") {
    const {
      calories = "—",
      proteinGrams = "—",
      carbsGrams = "—",
      fatsGrams = "—",
      goalLabel = "Strength & Lean Recomposition",
      weightDisplay = "—",
    } = payload || {};

    return {
      subject: `Your Personalized Over-40 Protein & Calorie Blueprint — World Fitness Zone`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <div style="background:#071A2B;color:#ffffff;padding:24px 28px;">
            <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">World Fitness Zone • Over-40 Nutrition</div>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">Your Custom Daily Targets, ${safeName}</h1>
          </div>
          <div style="padding:24px 28px;line-height:1.6;">
            <p>Here are your tailored daily macro targets for <strong>${escapeHtml(goalLabel)}</strong> (Weight: ${escapeHtml(weightDisplay)}):</p>
            <div style="background:#F7F9FC;border:1px solid #dbeafe;border-radius:12px;padding:18px;margin:18px 0;">
              <p style="margin:6px 0;"><strong>Daily Calories:</strong> ${escapeHtml(calories)} kcal</p>
              <p style="margin:6px 0;"><strong>Protein Target:</strong> ${escapeHtml(proteinGrams)}g / day</p>
              <p style="margin:6px 0;"><strong>Carbohydrates:</strong> ${escapeHtml(carbsGrams)}g / day</p>
              <p style="margin:6px 0;"><strong>Healthy Fats:</strong> ${escapeHtml(fatsGrams)}g / day</p>
            </div>
            <h3 style="margin-top:20px;color:#155EEF;">Coach James&apos;s Over-40 Anchor Rules:</h3>
            <ul>
              <li>Aim for 30–40g of protein at your first meal to support muscle protein synthesis and curb cravings.</li>
              <li>Drink 500ml water upon waking + a pinch of Celtic sea salt (2.5L–3.5L daily total).</li>
              <li>Pair this nutrition target with 3–4 progressive strength sessions per week (45–55 mins max).</li>
            </ul>
            <p style="margin-top:22px;">
              Ready for the full 12-week roadmap, visual workout cards, and personal form checks?<br/>
              <strong>WhatsApp Coach James:</strong> +44 7776899913
            </p>
          </div>
        </div>
      `,
    };
  }

  if (type === "training_split_quiz") {
    const {
      recommendedSplit = "3-Day Full-Body Joint-Friendly Strength",
      weeklyDays = "3 Days / Week",
      focusSummary = "Joint mobility + progressive mechanical tension",
      answersSummary = [],
    } = payload || {};

    const answerList = Array.isArray(answersSummary)
      ? answersSummary.map((a) => `<li>${escapeHtml(a)}</li>`).join("")
      : "";

    return {
      subject: `Your Recommended 12-Week Training Split — World Fitness Zone`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <div style="background:#071A2B;color:#ffffff;padding:24px 28px;">
            <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">World Fitness Zone • 60-Second Split Quiz</div>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">Your Ideal Plan, ${safeName}</h1>
          </div>
          <div style="padding:24px 28px;line-height:1.6;">
            <div style="background:#EAF2FF;border-left:4px solid #155EEF;padding:16px 18px;border-radius:8px;margin-bottom:18px;">
              <div style="font-size:12px;font-weight:700;color:#155EEF;text-transform:uppercase;">Recommended Split</div>
              <h2 style="margin:4px 0;font-size:20px;">${escapeHtml(recommendedSplit)}</h2>
              <p style="margin:4px 0 0;"><strong>Schedule:</strong> ${escapeHtml(weeklyDays)} • <strong>Focus:</strong> ${escapeHtml(focusSummary)}</p>
            </div>
            ${answerList ? `<p><strong>Your Quiz Profile:</strong></p><ul>${answerList}</ul>` : ""}
            <h3 style="margin-top:20px;color:#155EEF;">Your Next Step:</h3>
            <p>Each session takes just 45–55 minutes and includes joint-friendly warm-up flows plus dumbbell-only home alternatives.</p>
            <p style="margin-top:18px;">Reply to this email or message Coach James directly on WhatsApp (<strong>+44 7776899913</strong>) to reserve your spot in the 12-Week &ldquo;20-Year Evolution&rdquo; Blueprint.</p>
          </div>
        </div>
      `,
    };
  }

  if (type === "consultation_booking") {
    const {
      preferredTime = "Flexible",
      goal = "12-Week / 13-Week Transformation",
      notes = "",
    } = payload || {};

    return {
      subject: `Free Consultation Request Confirmed — World Fitness Zone`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <div style="background:#071A2B;color:#ffffff;padding:24px 28px;">
            <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">World Fitness Zone • Free Consultation</div>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">We&apos;ve Received Your Consultation Request, ${safeName}!</h1>
          </div>
          <div style="padding:24px 28px;line-height:1.6;">
            <p>Thank you for booking a Free Fitness &amp; Nutrition Consultation with Coach James&apos;s team.</p>
            <div style="background:#F7F9FC;border:1px solid #dbeafe;border-radius:12px;padding:16px 18px;margin:18px 0;">
              <p style="margin:5px 0;"><strong>Primary Goal:</strong> ${escapeHtml(goal)}</p>
              <p style="margin:5px 0;"><strong>Preferred Time Window:</strong> ${escapeHtml(preferredTime)}</p>
              ${notes ? `<p style="margin:5px 0;"><strong>Notes:</strong> ${escapeHtml(notes)}</p>` : ""}
            </div>
            <p>Coach James will reach out shortly via email/WhatsApp with your direct calendar slot (Calendly link integration launching soon).</p>
            <p style="margin-top:18px;">Need to lock in your slot sooner? Reply directly to this email or WhatsApp Coach James on <strong>+44 7776899913</strong>.</p>
          </div>
        </div>
      `,
    };
  }

  if (type === "tier3_questionnaire") {
    const {
      answersSummary = [],
    } = payload || {};

    const answerList = Array.isArray(answersSummary)
      ? answersSummary.map((a) => `<li>${escapeHtml(a)}</li>`).join("")
      : "";

    return {
      subject: `Your Recommended Plan: Tier 3 VIP (13-Week Transformation) — World Fitness Zone`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <div style="background:#071A2B;color:#ffffff;padding:24px 28px;">
            <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">World Fitness Zone • Meal Plan &amp; Tier Assessment</div>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">Your Recommended Tier, ${safeName}: Tier 3 VIP</h1>
          </div>
          <div style="padding:24px 28px;line-height:1.6;">
            <div style="background:#FFFBEB;border-left:4px solid #FFC928;padding:16px 18px;border-radius:8px;margin-bottom:18px;">
              <div style="font-size:12px;font-weight:700;color:#B45309;text-transform:uppercase;">Why Tier 3 Is Recommended</div>
              <p style="margin:6px 0 0;"><strong>Your eating habits need to be completely reset</strong> in order for you to reach your goal within 13 weeks—and that requires full hands-on meal accountability, unlimited 1-on-1 gym coaching, and 24-hour support.</p>
            </div>
            <h3 style="margin-top:16px;color:#155EEF;">Everything Included in Tier 3 (13-Week Transformation):</h3>
            <ul>
              <li>Direct meal plan tailored to you &amp; reviewed every month (never go hungry)</li>
              <li>121 online video call whilst at the gym</li>
              <li>24-hour direct support</li>
              <li><strong>Unlimited 121 Gym training with the owner of World Fitness Zone</strong> at any gym you choose</li>
              <li>Personalized training &amp; bespoke training cards tailored specifically to your goal</li>
              <li>FREE Official WFZ &ldquo;IN USE&rdquo; microfiber gym towel</li>
            </ul>
            ${answerList ? `<p style="margin-top:16px;"><strong>Your Questionnaire Summary:</strong></p><ul>${answerList}</ul>` : ""}
            <p style="margin-top:20px;">Reply directly to this email or WhatsApp Coach James on <strong>+44 7776899913</strong> to start your 13-week Tier 3 transformation this week.</p>
          </div>
        </div>
      `,
    };
  }

  if (type === "blueprint_reservation") {
    const {
      paymentPreference = "One-Time Investment (£299)",
      includeTowelBump = false,
      totalEstimate = "£299",
    } = payload || {};

    return {
      subject: `Spot Reserved: 12-Week "20-Year Evolution" Blueprint — World Fitness Zone`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <div style="background:#071A2B;color:#ffffff;padding:24px 28px;">
            <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">World Fitness Zone • Cohort Enrollment</div>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">Welcome, ${safeName}! Your Spot Request is Confirmed</h1>
          </div>
          <div style="padding:24px 28px;line-height:1.6;">
            <p>Thank you for registering your interest in the <strong>12-Week &ldquo;20-Year Evolution&rdquo; Strength &amp; Mobility Blueprint</strong>.</p>
            <div style="background:#F7F9FC;border:1px solid #e2e8f0;border-radius:12px;padding:16px 18px;margin:18px 0;">
              <p style="margin:5px 0;"><strong>Selected Option:</strong> ${escapeHtml(paymentPreference)}</p>
              <p style="margin:5px 0;"><strong>Official WFZ &ldquo;IN USE&rdquo; Gym Towel (£17.99):</strong> ${includeTowelBump ? "Yes — Added to Reservation" : "Not selected"}</p>
              <p style="margin:5px 0;"><strong>Estimated Total:</strong> ${escapeHtml(totalEstimate)}</p>
              <p style="margin:5px 0;"><strong>Included Free Bonuses:</strong> Weekly Sets Cheat Sheet (£29) + Deep Squat &amp; Glute Guide (£39) + Lifetime Updates (£97)</p>
            </div>
            <p>Online payment checkout links are being finalized — Coach James&apos;s team will reach out shortly with your direct onboarding link and instant portal access.</p>
            <p>For fast-track onboarding right now, message Coach James on WhatsApp: <strong>+44 7776899913</strong>.</p>
          </div>
        </div>
      `,
    };
  }

  // Default: free_lower_body_card (Pop-up / Lead Magnet)
  return {
    subject: `Your Free 4-Week Joint-Friendly Lower Body Card — World Fitness Zone`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#071A2B;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
        <div style="background:#071A2B;color:#ffffff;padding:24px 28px;">
          <div style="color:#FFC928;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">World Fitness Zone • Free Training Card</div>
          <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">Your 4-Week Joint-Friendly Lower Body Card, ${safeName}</h1>
        </div>
        <div style="padding:24px 28px;line-height:1.6;">
          <p>Here is your joint-friendly lower-body routine designed specifically for strong glutes, pain-free knees, and lower-back protection:</p>
          <div style="background:#F7F9FC;border:1px solid #dbeafe;border-radius:12px;padding:18px;margin:18px 0;">
            <p style="margin:6px 0;"><strong>1. 10-Min Joint Primer:</strong> 90/90 Hip Switches (2x8/side) + Ankle Rocks (2x10/side) + Glute Bridges (2x12)</p>
            <p style="margin:6px 0;"><strong>2. Box / Goblet Squat (Pain-Free Depth):</strong> 3 Sets x 8–10 Reps (2-sec controlled lower, 90s rest)</p>
            <p style="margin:6px 0;"><strong>3. Dumbbell Romanian Deadlift (RDL):</strong> 3 Sets x 10 Reps (hips back, soft knees, neutral spine)</p>
            <p style="margin:6px 0;"><strong>4. Supported Split Squat or Step-Up:</strong> 3 Sets x 8/leg (upright torso, knee tracks over mid-foot)</p>
            <p style="margin:6px 0;"><strong>5. Dead Bug Core Bracing:</strong> 3 Sets x 8/side (low back pressed gently into floor)</p>
          </div>
          <p>Perform this session 2x per week for the next 4 weeks, adding 1–2 reps or a small weight bump each week.</p>
          <p style="margin-top:18px;">Want the full 12-week system + form checks? WhatsApp Coach James on <strong>+44 7776899913</strong> or reply directly to this email.</p>
        </div>
      </div>
    `,
  };
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { type = "free_lower_body_card", name = "", email = "", phone = "", payload = {} } = body || {};

    const cleanEmail = String(email).trim();
    const cleanName = String(name).trim() || "Member";

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        { error: "Email service credentials are not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = createTransporter();
    const userMail = withTeamConfirmation(buildUserEmailContent({ type, name: cleanName, payload }));

    // Save email to weekly coaching newsletter list (non-blocking)
    try {
      await saveSubscriber({ email: cleanEmail, name: cleanName, source: type });
    } catch {
      // Never block lead delivery on subscriber storage
    }

    // 1. Send automatic result / resource email directly to the user
    await transporter.sendMail({
      from: `"World Fitness Zone" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      replyTo: "worldfitnesszone@consultant.com",
      subject: userMail.subject,
      html: userMail.html,
    });

    // 2. Send lead notification to Coach James's inbox
    const payloadLines = Object.entries(payload || {})
      .map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`)
      .join("\n");

    await transporter.sendMail({
      from: `"World Fitness Zone Website" <${process.env.EMAIL_USER}>`,
      to: "worldfitnesszone@consultant.com",
      replyTo: cleanEmail,
      subject: `[WFZ Lead: ${type}] ${cleanName} (${cleanEmail})`,
      text: `New website lead captured!\n\nType: ${type}\nName: ${cleanName}\nEmail: ${cleanEmail}${phone ? `\nPhone/WhatsApp: ${phone}` : ""}\n\nDetails:\n${payloadLines || "N/A"}`,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Sent! Check your inbox for your personalized World Fitness Zone email.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Lead email error:", error);
    return NextResponse.json(
      { error: "Could not send email right now. Please try again or WhatsApp +44 7776899913." },
      { status: 500 }
    );
  }
}

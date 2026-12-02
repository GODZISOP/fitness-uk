import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODELS = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"];
const CACHE_PATH = path.join(process.cwd(), "src", "data", "weekly-quiz-cache.json");

let memoryCache = {};

function getIsoWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

const FALLBACK_QUIZ_SETS = [
  [
    {
      id: "schedule",
      question: "1. How many days per week can you realistically train (45–55 mins)?",
      options: [
        { value: "3days", label: "3 Days / Week (Mon / Wed / Fri style)", daysPreference: "3days" },
        { value: "4days", label: "4 Days / Week (Upper / Lower balance)", daysPreference: "4days" },
      ],
    },
    {
      id: "joints",
      question: "2. Which area needs the most joint-friendly care right now?",
      options: [
        { value: "knees", label: "Knees & Hips (Squat depth & stair comfort)", jointFocus: "knees" },
        { value: "back", label: "Lower Back & Core (Posture & hip-hinge safety)", jointFocus: "back" },
        { value: "shoulders", label: "Shoulders & Upper Back (Neck tension & mobility)", jointFocus: "shoulders" },
      ],
    },
    {
      id: "equipment",
      question: "3. Where will you do most of your workouts?",
      options: [
        { value: "gym", label: "Commercial Gym (Barbells, Cables & Machines)", environment: "gym" },
        { value: "home", label: "At Home (Dumbbells & Bench Alternative)", environment: "home" },
      ],
    },
    {
      id: "experience",
      question: "4. What best describes your current strength experience?",
      options: [
        { value: "beginner", label: "Returning or Brand New to Lifting Weights", daysPreference: "3days" },
        { value: "intermediate", label: "Already Training — Stuck on a Plateau", daysPreference: "4days" },
      ],
    },
    {
      id: "goal",
      question: "5. What is your #1 priority over the next 12 weeks?",
      options: [
        { value: "tone_fat", label: "Drop Midsection Fat & Tone Arms/Glutes", jointFocus: "knees" },
        { value: "strength_longevity", label: "Build Pain-Free Strength & All-Day Energy", jointFocus: "back" },
      ],
    },
  ],
  [
    {
      id: "schedule",
      question: "1. Which weekly workout rhythm fits your career and recovery best?",
      options: [
        { value: "3days_flex", label: "3 Non-Consecutive Days (Full-body recovery between sessions)", daysPreference: "3days" },
        { value: "4days_split", label: "4 Focused Days (Shorter targeted Upper & Lower workouts)", daysPreference: "4days" },
      ],
    },
    {
      id: "joints",
      question: "2. When you wake up or stand up after sitting, where do you feel the most stiffness?",
      options: [
        { value: "hips_knees", label: "Tight hips or stiff knees on stairs and squats", jointFocus: "knees" },
        { value: "lumbar", label: "Tight lower back after desk hours or deadlifts", jointFocus: "back" },
        { value: "upper_back", label: "Rounded shoulders, tight neck, or overhead discomfort", jointFocus: "shoulders" },
      ],
    },
    {
      id: "equipment",
      question: "3. What training setup feels easiest for you to stay consistent with?",
      options: [
        { value: "gym_floor", label: "Gym Floor (Cables, Leg Press, Dumbbells & Barbells)", environment: "gym" },
        { value: "home_db", label: "Home Setup (Adjustable Dumbbells & Bench)", environment: "home" },
      ],
    },
    {
      id: "recovery",
      question: "4. How does your energy feel after your current workouts?",
      options: [
        { value: "drained", label: "Drained and sore — HIIT or cardio leaves me exhausted", daysPreference: "3days" },
        { value: "ready", label: "Good recovery — ready for structured progressive overload", daysPreference: "4days" },
      ],
    },
    {
      id: "goal",
      question: "5. Which 12-week milestone would make you proudest?",
      options: [
        { value: "glutes_waist", label: "Stronger glutes, defined shoulders & looser waistbands", jointFocus: "knees" },
        { value: "posture_power", label: "Bulletproof posture, deep sleep & pain-free lifting", jointFocus: "shoulders" },
      ],
    },
  ],
  [
    {
      id: "schedule",
      question: "1. How much weekly training volume can you commit to without burning out?",
      options: [
        { value: "three_days", label: "3 Days / Week (45–55 min efficient sessions)", daysPreference: "3days" },
        { value: "four_days", label: "4 Days / Week (Upper/Lower split for extra sculpting)", daysPreference: "4days" },
      ],
    },
    {
      id: "joints",
      question: "2. Which movement pattern makes you hesitate most right now?",
      options: [
        { value: "squat_lunge", label: "Deep squats or lunges (knee or ankle tightness)", jointFocus: "knees" },
        { value: "hinge_rdl", label: "Romanian deadlifts or bending forward (lower-back worry)", jointFocus: "back" },
        { value: "press_row", label: "Overhead pressing or pulling (shoulder pinching)", jointFocus: "shoulders" },
      ],
    },
    {
      id: "equipment",
      question: "3. Where will you use your WFZ Visual Workout Cards?",
      options: [
        { value: "commercial", label: "In a Commercial Gym", environment: "gym" },
        { value: "home_space", label: "In My Home Training Space", environment: "home" },
      ],
    },
    {
      id: "card_style",
      question: "4. What is your biggest hurdle on the gym floor today?",
      options: [
        { value: "unsure_sets", label: "Not knowing how many sets/reps each muscle needs", daysPreference: "3days" },
        { value: "plateau", label: "Doing workouts consistently without visible muscle tone", daysPreference: "4days" },
      ],
    },
    {
      id: "goal",
      question: "5. What result matters most to you after 40?",
      options: [
        { value: "lean_recomp", label: "Body recomposition — lose soft midsection fat & firm up", jointFocus: "back" },
        { value: "resilience", label: "Joint resilience, bone density & confident strength", jointFocus: "knees" },
      ],
    },
  ],
  [
    {
      id: "schedule",
      question: "1. Pick your ideal weekly training cadence for the next 12 weeks:",
      options: [
        { value: "3x", label: "3x Weekly Full-Body Strength + Mobility", daysPreference: "3days" },
        { value: "4x", label: "4x Weekly Upper / Lower Progressive Split", daysPreference: "4days" },
      ],
    },
    {
      id: "joints",
      question: "2. Which joint-mobility flow would help your body feel 10 years younger?",
      options: [
        { value: "ankle_hip", label: "Ankle & Hip Mobility for Pain-Free Squats", jointFocus: "knees" },
        { value: "spine_core", label: "Core Bracing & Glute Activation for Lower-Back Relief", jointFocus: "back" },
        { value: "thoracic_shoulder", label: "Thoracic & Shoulder Mobility for Upright Posture", jointFocus: "shoulders" },
      ],
    },
    {
      id: "equipment",
      question: "3. Which equipment option matches your routine?",
      options: [
        { value: "full_gym", label: "Full Gym Access (Machines, Cables & Free Weights)", environment: "gym" },
        { value: "dumbbells", label: "Home Dumbbell & Bench Routine", environment: "home" },
      ],
    },
    {
      id: "background",
      question: "4. Where are you starting from this week?",
      options: [
        { value: "restart", label: "Getting back into lifting after a break", daysPreference: "3days" },
        { value: "consistent", label: "Lifting 2–3x now and ready for structured progression", daysPreference: "4days" },
      ],
    },
    {
      id: "goal",
      question: "5. What outcome do you want most by Week 12?",
      options: [
        { value: "strength_tone", label: "Visible arm, shoulder & glute definition without exhaustion", jointFocus: "shoulders" },
        { value: "energy_longevity", label: "Pain-free movement, deeper sleep & lifelong strength", jointFocus: "back" },
      ],
    },
  ],
];

async function readCacheFile() {
  try {
    const raw = await fs.readFile(CACHE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      memoryCache = { ...parsed, ...memoryCache };
    }
  } catch {
    // Ignore read issues
  }
  return memoryCache;
}

async function writeCacheFile(nextCache) {
  memoryCache = nextCache;
  try {
    // Keep cache compact (max latest 24 entries)
    const keys = Object.keys(nextCache);
    if (keys.length > 24) {
      const trimmed = {};
      keys.slice(-24).forEach((k) => {
        trimmed[k] = nextCache[k];
      });
      memoryCache = trimmed;
    }
    await fs.writeFile(CACHE_PATH, JSON.stringify(memoryCache, null, 2), "utf8");
  } catch {
    // Ignore read-only filesystem errors (e.g., serverless hosting)
  }
}

function validateQuizQuestions(questions) {
  if (!Array.isArray(questions) || questions.length < 4 || questions.length > 6) {
    return null;
  }
  const normalized = [];
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    if (!q || typeof q.question !== "string" || !Array.isArray(q.options) || q.options.length < 2) {
      return null;
    }
    const cleanOptions = q.options
      .filter((o) => o && typeof o.label === "string" && o.label.trim().length > 3)
      .slice(0, 4)
      .map((o, oIdx) => ({
        value: typeof o.value === "string" && o.value.trim() ? o.value.trim() : `opt_${i}_${oIdx}`,
        label: o.label.trim(),
        ...(o.daysPreference === "3days" || o.daysPreference === "4days"
          ? { daysPreference: o.daysPreference }
          : {}),
        ...(o.jointFocus === "knees" || o.jointFocus === "back" || o.jointFocus === "shoulders"
          ? { jointFocus: o.jointFocus }
          : {}),
        ...(o.environment === "gym" || o.environment === "home"
          ? { environment: o.environment }
          : {}),
      }));

    if (cleanOptions.length < 2) return null;

    normalized.push({
      id: typeof q.id === "string" && q.id.trim() ? q.id.trim() : `q_${i + 1}`,
      question: q.question.trim(),
      options: cleanOptions,
    });
  }
  return normalized;
}

async function generateWeeklyAiQuestions(weekKey, rotation) {
  const apiKeys = Array.from(
    new Set([process.env.GROQ_CHAT_API_KEY, process.env.GROQ_API_KEY].filter(Boolean))
  );
  if (apiKeys.length === 0) return null;

  const themes = [
    "busy professionals balancing strength, joint comfort, and hormonal recovery",
    "women restarting resistance training after 40 without knee or lower-back flare-ups",
    "gym-floor vs home dumbbell consistency, glute activation, and posture strength",
    "breaking fat-loss plateaus by swapping exhausting HIIT for progressive mechanical tension",
  ];
  const theme = themes[(rotation + Number(weekKey.slice(-2) || 0)) % themes.length];

  const prompt = `Generate a fresh, engaging 5-question Training Split Assessment Quiz for World Fitness Zone (Women Over 40 Strength & Mobility Blueprint).
Week Identifier: ${weekKey} | Variation Rotation: #${rotation + 1}
Angle for this edition: ${theme}

Return STRICT VALID JSON ONLY (no markdown fences, no commentary) with this exact shape:
{
  "questions": [
    {
      "id": "schedule",
      "question": "1. ...",
      "options": [
        { "value": "3days", "label": "...", "daysPreference": "3days" },
        { "value": "4days", "label": "...", "daysPreference": "4days" }
      ]
    },
    {
      "id": "joints",
      "question": "2. ...",
      "options": [
        { "value": "knees", "label": "...", "jointFocus": "knees" },
        { "value": "back", "label": "...", "jointFocus": "back" },
        { "value": "shoulders", "label": "...", "jointFocus": "shoulders" }
      ]
    },
    {
      "id": "equipment",
      "question": "3. ...",
      "options": [
        { "value": "gym", "label": "...", "environment": "gym" },
        { "value": "home", "label": "...", "environment": "home" }
      ]
    },
    {
      "id": "experience",
      "question": "4. ...",
      "options": [
        { "value": "beginner", "label": "...", "daysPreference": "3days" },
        { "value": "intermediate", "label": "...", "daysPreference": "4days" }
      ]
    },
    {
      "id": "goal",
      "question": "5. ...",
      "options": [
        { "value": "tone_fat", "label": "...", "jointFocus": "knees" },
        { "value": "strength_longevity", "label": "...", "jointFocus": "back" }
      ]
    }
  ]
}
Keep questions crisp, warm, empowering, and genuinely varied for Edition #${rotation + 1} of ${weekKey}.`;

  for (const apiKey of apiKeys) {
    for (const model of MODELS) {
      try {
        const res = await fetch(GROQ_API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              {
                role: "system",
                content: "You are a strength & biomechanics coach creating structured JSON quiz sets.",
              },
              { role: "user", content: prompt },
            ],
            temperature: 0.75,
            max_tokens: 900,
          }),
        });

        if (!res.ok) continue;
        const data = await res.json();
        const rawText = data?.choices?.[0]?.message?.content || "";
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) continue;
        const parsed = JSON.parse(jsonMatch[0]);
        const valid = validateQuizQuestions(parsed?.questions);
        if (valid) return valid;
      } catch {
        continue;
      }
    }
  }
  return null;
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const rotationRaw = Number(searchParams.get("rotation") || 0);
  const rotation = Number.isFinite(rotationRaw) && rotationRaw >= 0 ? Math.floor(rotationRaw) % 8 : 0;

  const weekKey = getIsoWeekKey();
  const cacheKey = `${weekKey}_r${rotation}`;
  const cache = await readCacheFile();

  if (cache[cacheKey]?.questions) {
    return NextResponse.json({
      weekKey,
      rotation,
      source: cache[cacheKey].source || "ai_cached",
      questions: cache[cacheKey].questions,
    });
  }

  const aiQuestions = await generateWeeklyAiQuestions(weekKey, rotation);
  if (aiQuestions) {
    const entry = {
      weekKey,
      rotation,
      source: "groq_ai",
      generatedAt: new Date().toISOString(),
      questions: aiQuestions,
    };
    await writeCacheFile({ ...cache, [cacheKey]: entry });
    return NextResponse.json({
      weekKey,
      rotation,
      source: "groq_ai",
      questions: aiQuestions,
    });
  }

  // Guaranteed fallback rotation if AI is offline/unavailable
  const weekNum = Number(weekKey.slice(-2) || 0);
  const fallbackIndex = (weekNum + rotation) % FALLBACK_QUIZ_SETS.length;
  return NextResponse.json({
    weekKey,
    rotation,
    source: "curated_rotation",
    questions: FALLBACK_QUIZ_SETS[fallbackIndex],
  });
}

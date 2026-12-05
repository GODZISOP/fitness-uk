import fs from "fs/promises";
import path from "path";
import { supabase } from "./supabase";

const LOCAL_FILE = path.join(process.cwd(), "src", "data", "subscribers.json");
const TABLE_NAME = "wfz_subscribers";

async function readLocalSubscribers() {
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalSubscribers(list) {
  try {
    await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await fs.writeFile(LOCAL_FILE, JSON.stringify(list, null, 2), "utf8");
  } catch {
    // Ignore read-only filesystem errors in serverless production
  }
}

/**
 * Save or update a subscriber email in Supabase (with local JSON fallback).
 */
export async function saveSubscriber({ email, name = "Member", source = "website" }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanName = String(name || "Member").trim() || "Member";
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { saved: false };
  }

  const record = {
    email: cleanEmail,
    name: cleanName,
    source: String(source || "website"),
    active: true,
    updated_at: new Date().toISOString(),
  };

  try {
    const { error } = await supabase
      .from(TABLE_NAME)
      .upsert(record, { onConflict: "email" });
    if (!error) {
      return { saved: true, store: "supabase" };
    }
  } catch {
    // Fall through to local fallback
  }

  const existing = await readLocalSubscribers();
  const idx = existing.findIndex((item) => item.email === cleanEmail);
  if (idx >= 0) {
    existing[idx] = { ...existing[idx], ...record };
  } else {
    existing.push({ ...record, created_at: new Date().toISOString() });
  }
  await writeLocalSubscribers(existing);
  return { saved: true, store: "local" };
}

/**
 * Return all active subscribers from Supabase (falling back to local JSON).
 */
export async function getActiveSubscribers() {
  try {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select("email, name, source, active")
      .eq("active", true);
    if (!error && Array.isArray(data)) {
      return data;
    }
  } catch {
    // Fallback below
  }

  const local = await readLocalSubscribers();
  return local.filter((s) => s.active !== false);
}

/**
 * Unsubscribe an email from weekly program updates.
 */
export async function unsubscribeEmail(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail) return false;

  try {
    const { error } = await supabase
      .from(TABLE_NAME)
      .update({ active: false, updated_at: new Date().toISOString() })
      .eq("email", cleanEmail);
    if (!error) return true;
  } catch {
    // Fallback below
  }

  const local = await readLocalSubscribers();
  const updated = local.map((item) =>
    item.email === cleanEmail ? { ...item, active: false } : item
  );
  await writeLocalSubscribers(updated);
  return true;
}

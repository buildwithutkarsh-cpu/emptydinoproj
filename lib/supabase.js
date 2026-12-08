import { createClient } from "@supabase/supabase-js";

let client;
const clean = (v) => (v || "").trim().replace(/^["']|["']$/g, "");

export function db() {
  if (client) return client;
  const url = clean(process.env.SUPABASE_URL);
  const key = clean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local (then restart `npm run dev`).");
  }
  if (!/^https:\/\/.+/.test(url)) {
    throw new Error("SUPABASE_URL must look like https://xxxx.supabase.co");
  }
  if (key.startsWith("eyJ")) {
    try {
      const role = JSON.parse(Buffer.from(key.split(".")[1], "base64").toString()).role;
      if (role === "anon") throw new Error("anon");
    } catch (e) {
      if (e.message === "anon") {
        throw new Error("SUPABASE_SERVICE_ROLE_KEY is the anon key. Use the service_role (secret) key from Project Settings > API.");
      }
    }
  }
  client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}

// Turn a Supabase/setup error into a message that says what to fix.
export function explain(err) {
  const msg = String(err?.message || err || "");
  const code = err?.code;
  if (code === "42P01" || code === "PGRST205" || /could not find the table|does not exist/i.test(msg))
    return "Database tables not found. Run supabase/schema.sql in the Supabase SQL Editor.";
  if (code === "42501" || /permission denied|row-level security/i.test(msg))
    return "Supabase denied access. Use the service_role key (not anon) in SUPABASE_SERVICE_ROLE_KEY.";
  if (/invalid api key|jwt|apikey/i.test(msg))
    return "Supabase rejected the key. Re-copy SUPABASE_SERVICE_ROLE_KEY from Project Settings > API.";
  if (/fetch failed|ENOTFOUND|ECONNREFUSED/i.test(msg))
    return "Cannot reach Supabase. Check SUPABASE_URL.";
  return msg || "Unknown error.";
}

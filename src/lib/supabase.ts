import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

// Read-only client, safe to use anywhere (it only has access to what
// Row Level Security in supabase/schema.sql allows the public to see).
export const supabase = createClient(url, anonKey, {
  auth: { persistSession: false }
});

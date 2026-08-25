import "server-only";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string;

// This client bypasses Row Level Security. NEVER import this file from
// client components or expose SUPABASE_SERVICE_ROLE_KEY to the browser.
// It must only be used inside app/api/** route handlers or server actions.
export const supabaseAdmin = createClient(url, serviceRoleKey, {
  auth: { persistSession: false }
});

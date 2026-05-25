import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://kbzaybezbxeufhadupba.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_gcEQ6yGuBqHuq0zzY4mFsA_X1LtZh9t";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

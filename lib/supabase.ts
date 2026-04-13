import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null | undefined;

export const getSupabaseAdmin = () => {
  if (cachedClient !== undefined) {
    return cachedClient;
  }

  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    cachedClient = null;
    return cachedClient;
  }

  cachedClient = createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cachedClient;
};

export const insertRecord = async <T extends Record<string, unknown>>(table: string, payload: T) => {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return { persisted: false as const };
  }

  const { error } = await supabase.from(table).insert(payload as never);
  if (error) {
    throw error;
  }

  return { persisted: true as const };
};

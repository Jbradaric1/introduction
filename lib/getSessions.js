import { supabase } from "./supabaseClient";

export async function getUserSession() {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) return { user: null, role: null };
  if (!session) return { user: null, role: null };

  // pretpostavimo da u user metadata postoji role
  const role = session.user?.user_metadata?.role || "user";
  return { user: session.user, role };
}

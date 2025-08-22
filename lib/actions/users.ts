"use server";

import {createSupabaseServerClient} from "../db/server";

export const getUsers = async () => {
  const supabase = await createSupabaseServerClient();
  const userId = (await supabase.auth.getUser()).data.user?.id;
  const result = await supabase.from("users").select("*").eq("id", userId).single();
  return result.data;
};

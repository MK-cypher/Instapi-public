"use server";

import {getUsers} from "@/lib/actions/users";
import {supabaseAdmin} from "@/lib/db/admin";
import {createSupabaseServerClient} from "@/lib/db/server";
import {getSubscription} from "@/lib/payment/stripe";
import {SupabaseClient} from "@supabase/supabase-js";
import {revalidatePath} from "next/cache";

export const getUser = async () => {
  const supabase = await createSupabaseServerClient();

  let {data, error} = await supabase.from("users").select("*, subscription(*)").single();
  if (error) {
    console.log(error);
    return null;
  }
  const {isSub, isActive, currentPlan} = await getSubscription(data);
  data = {...data, isSub, isActive, currentPlan};
  return data;
};

export const getUserById = async (id: string, supabaseClient?: SupabaseClient<any, "public", any>) => {
  let supabase = supabaseClient as SupabaseClient<any, "public", any>;
  if (!supabaseClient) {
    supabase = await supabaseAdmin();
  }

  let {data, error} = await supabase.from("users").select("*, subscription(*)").eq("id", id).single();
  if (error) {
    console.log(error);
    return null;
  }
  const {isSub, isActive, currentPlan} = await getSubscription(data);
  data = {...data, isSub, isActive, currentPlan};
  return data;
};

export const profileSave = async (userData: any) => {
  const dbuserData = await getUsers();

  const username = userData.username;
  const name = userData.name;
  const supabase = await supabaseAdmin();
  const {error} = await supabase.from("users").update({username, name}).eq("id", dbuserData.id);
  if (error) {
    console.log(error);
    return JSON.stringify({error: "Something went wrong!"});
  } else {
    revalidatePath(`${process.env.SITE_URL}/dashboard`);
    return JSON.stringify({
      succsess: "Profile changes have been saved succsessfully!",
    });
  }
};

"use server";

import {createSupabaseServerClient} from "@/lib/db/server";
import {getUser} from "./users";

export const APIGenerate = async (data: string) => {
  const supabase = await createSupabaseServerClient();
  const user = await getUser();
  if (!user.isSub) {
    const data = JSON.parse(await getApis());
    if (data.length >= 3)
      return {error: "Maximum API limit has been reached", description: "Upgrade to create more APIs", cta: "Upgrade"};
  }
  const jsonData = JSON.parse(data);
  const {data: apiID, error} = await supabase.from("apis").insert({data: jsonData}).select("id");
  if (error) {
    console.log(error);
    return {error: "Something went wrong!", id: null};
  }
  const id = apiID[0].id;
  return {error: false, id};
};

export const getApis = async () => {
  const supabase = await createSupabaseServerClient();

  const {data} = await supabase.from("apis").select("*");
  return JSON.stringify(data);
};

export const getApi = async (id: string) => {
  const supabase = await createSupabaseServerClient();

  const {data} = await supabase.from("apis").select("*, apiRequests:requests(*)").eq("id", id);
  let monthlyRequests;
  let dailyRequests;
  if (data?.length) {
    monthlyRequests = data[0].apiRequests.filter((req: any) => isCurrentMonth(req.created_at)).length;
    dailyRequests = data[0].apiRequests.filter((req: any) => isToday(req.created_at)).length;
    data[0].monthlyRequests = monthlyRequests;
    data[0].dailyRequests = dailyRequests;
  }

  return JSON.stringify(data);
};

export const updateAPI = async (id: string, data: any) => {
  const supabase = await createSupabaseServerClient();
  const user = await getUser();
  if (!user.isSub) {
    delete data.endpoint;
  }

  const jsonData = JSON.parse(data.data);
  data.data = jsonData;
  const {error} = await supabase
    .from("apis")
    .update({...data, updated_at: new Date()})
    .eq("id", id);

  if (error) {
    return JSON.stringify({error: "Something went wrong!"});
  }

  return JSON.stringify({error: false});
};

export const detleteApi = async (id: string) => {
  const supabase = await createSupabaseServerClient();
  const {error} = await supabase.from("apis").delete().eq("id", id);

  if (error) {
    return JSON.stringify({error: "Something went wrong!"});
  }

  return JSON.stringify({error: false});
};

// utils functions

const isToday = (date: string) => {
  const today = new Date();
  const requestDate = new Date(date);
  return (
    requestDate.getFullYear() === today.getFullYear() &&
    requestDate.getMonth() === today.getMonth() &&
    requestDate.getDate() === today.getDate()
  );
};

const isCurrentMonth = (date: string) => {
  const today = new Date();
  const requestDate = new Date(date);
  return requestDate.getFullYear() === today.getFullYear() && requestDate.getMonth() === today.getMonth();
};

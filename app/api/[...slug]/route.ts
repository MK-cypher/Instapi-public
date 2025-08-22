// app/api/[...slug]/route.js
import {getUserById} from "@/app/actions/users";
import {supabaseAdmin} from "@/lib/db/admin";
import {SupabaseClient} from "@supabase/supabase-js";
import {NextRequest, NextResponse} from "next/server";

interface RouteParams {
  params: {
    slug: string[];
  };
}

async function filterJsonbData(apiData: any, queryParams: any) {
  const limit = parseInt(queryParams.limit) || 100;
  const offset = parseInt(queryParams.offset) || 0;

  const filters = {...queryParams};
  delete filters.limit;
  delete filters.offset;
  delete filters.token;

  if (Array.isArray(apiData) && Object.keys(filters).length > 0) {
    for (const [key, value] of Object.entries(filters)) {
      apiData = apiData.filter((item: any) => item[key] == value);
    }
  }
  apiData = apiData.slice(offset, offset + limit);

  return apiData;
}

async function incrementRequestCount(supabase: SupabaseClient<any, "public", any>, api_id: string, user_id: string) {
  const {error} = await supabase.rpc("increment_requests", {api_id, user_id});
  if (error) console.log(error);
}

const saveRequest = async (
  supabase: SupabaseClient<any, "public", any>,
  status: number,
  endpoint: string,
  userId: string,
  apiId: string,
  message: string,
  method: string
) => {
  const ip = "";
  const user_agent = "";
  await supabase
    .from("requests")
    .insert({user_id: userId, endpoint, api_id: apiId, status, message, method, ip, user_agent});
};

export async function GET(request: NextRequest, {params}: RouteParams) {
  const {slug} = await params;
  const endpoint = "/" + slug.join("/");
  const {searchParams} = new URL(request.url);
  const queryParams = Object.fromEntries(searchParams.entries());
  try {
    const supabase = await supabaseAdmin();
    const {data} = await supabase.from("apis").select("*").eq("endpoint", endpoint);
    let api;
    if (data && data.length) {
      api = data[0];
      if (!api.is_active) {
        return NextResponse.json(
          {
            error: "Inactive",
            message: "This api endpoint is currently inactive",
            code: "INACTIVE_ENDPOINT",
          },
          {status: 401}
        );
      }
      const user = await getUserById(data[0].created_by, supabase);
      if (!user.isSub && user.requests >= 1000) {
        return NextResponse.json(
          {
            error: "Rate limit exceeded",
            message: "You have reached your request limit. Upgrade to Pro for unlimited requests.",
            code: "RATE_LIMIT_EXCEEDED",
          },
          {status: 429}
        );
      }
      if (api.token) {
        const authHeader = request.headers.get("authorization");
        let token = authHeader?.replace("Bearer ", "") || null;

        if (!token) {
          token = searchParams.get("token");
        }
        if (api.token != token) {
          return NextResponse.json(
            {
              error: "Unauthorized",
              message: "Invalid or missing authentication token",
              code: "INVALID_TOKEN",
            },
            {status: 401}
          );
        }
      }

      let filteredData = await filterJsonbData(api.data, queryParams);

      incrementRequestCount(supabase, api.id, user.id).catch(console.error);
      saveRequest(supabase, 200, endpoint, user.id, api.id, "", "GET");

      return NextResponse.json(filteredData, {status: 200});
    }
    return NextResponse.json(
      {
        error: "Not found",
        message: "The requested API endpoint does not exist",
        code: "ENDPOINT_NOT_FOUND",
      },
      {status: 404}
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        error: "Internal server error",
        message: "An unexpected error occurred while processing your request",
        code: "INTERNAL_ERROR",
      },
      {status: 500}
    );
  }
}

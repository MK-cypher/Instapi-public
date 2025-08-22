import {getApi} from "@/app/actions/apis";
import {notFound} from "next/navigation";
import ApiConfigurationPage from "./_components/ApiConfigurationPage";
import {ApiDbData} from "@/lib/type";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Dashboard | API Configuration",
  description: "",
};

export default async function page({params}: {params: {api: string}}) {
  const {api} = await params;
  const data: ApiDbData[] = JSON.parse(await getApi(api));
  if (!data || data.length === 0) {
    notFound();
  }

  return <ApiConfigurationPage apiData={data[0]} />;
}

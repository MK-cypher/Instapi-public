import UploadModal from "@/components/modals/UploadModal";
import ApiEndpointCard from "@/components/ui/ApiEndpointCard";
import {buttonVariants} from "@/components/ui/button";
import {Dialog, DialogContent, DialogTrigger} from "@/components/ui/dialog";
import {APIEndpoint} from "@/lib/type";
import {Upload} from "lucide-react";
import {Metadata} from "next";
import {getApis} from "../actions/apis";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "",
};
export default async function page() {
  const data: APIEndpoint[] = JSON.parse(await getApis());

  if (!data || !data.length) {
    return (
      <>
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-xl font-bold">APIs</h1>
        </div>
        <div className="flex items-center justify-center">
          <div>
            <div className="text-center text-xl mb-5 font-bold"> No Apis yet</div>
            <Dialog>
              <DialogTrigger className={`${buttonVariants({size: "lg"})}`}>
                <Upload className="mr-2 h-5 w-5" />
                <span className="">Create Your First API</span>
              </DialogTrigger>
              <DialogContent>
                <UploadModal />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </>
    );
  }
  return (
    <>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold">APIs</h1>
        <div className="">
          <Dialog>
            <DialogTrigger className={`${buttonVariants({size: "lg"})}`}>
              <Upload className="mr-2 h-5 w-5" />
              <span className="">Create new API</span>
            </DialogTrigger>
            <DialogContent>
              <UploadModal />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 w-full max-lg:grid-cols-2 max-md:grid-cols-1">
        {data.map((item) => (
          <ApiEndpointCard item={item} key={item.id} />
        ))}
      </div>
    </>
  );
}

"use client";
import {ArrowRight, Upload} from "lucide-react";
import Link from "next/link";
import {useUser} from "./context/UserContext";
import UploadModal from "./modals/UploadModal";
import {buttonVariants} from "./ui/button";
import {Dialog, DialogContent, DialogTrigger} from "./ui/dialog";

export default function Cta({variant}: {variant: "primary" | "outline"}) {
  const {user} = useUser();
  return (
    <>
      {!user ? (
        <Link
          href={"/signup"}
          className={`px-8 py-4 text-lg ${buttonVariants({
            variant: variant == "outline" ? "outline" : "default",
            size: "lg",
          })}`}
        >
          Get Started
          <ArrowRight />
        </Link>
      ) : (
        <Dialog>
          <DialogTrigger className={`${buttonVariants({size: "lg"})}`}>
            <Upload className="mr-2 h-5 w-5" />
            <span className="text-lg">Upload Your File</span>
          </DialogTrigger>
          <DialogContent>
            <UploadModal />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

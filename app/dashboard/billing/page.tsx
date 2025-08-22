import React from "react";
import ManageSub from "@/components/pricing/ManageSub";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Billing",
  description: "",
};

export default function page() {
  return (
    <div>
      <h1 className="text-xl font-bold">Billing</h1>
      <div className="mt-5">
        {/* <CurrentPlan /> */}
        <ManageSub />
      </div>
    </div>
  );
}

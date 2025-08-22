import ProfileSettings from "@/components/ProfileSettings";
import React from "react";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Settings",
  description: "",
};

export default function page() {
  return (
    <div>
      <h1 className="text-xl font-bold mb-5">Settings</h1>
      <ProfileSettings />
    </div>
  );
}

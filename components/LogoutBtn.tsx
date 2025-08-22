"use client";

import {signOut} from "@/app/(auth)/actions";
import {useState} from "react";
import {Button} from "./ui/button";

export default function LogoutBtn() {
  const [loading, setLoading] = useState(false);
  const logout = async () => {
    setLoading(true);
    await signOut();
    setLoading(false);
  };
  return (
    <Button onClick={logout} className={`${loading ? "loading" : ""}`}>
      Logout <span></span>
    </Button>
  );
}

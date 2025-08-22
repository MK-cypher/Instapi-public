"use client";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {LogOut} from "lucide-react";
import {signOut} from "@/app/(auth)/actions";

export default function UserBtn({userData}: {userData: any}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full z-[61] flex-shrink-0">
        <div className="widget-image ">
          <img src={userData.avatar ? userData.avatar : "/user.png"} alt="" className="rounded-full h-8" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        onCloseAutoFocus={(e) => {
          e.preventDefault();
        }}
        align="end"
        className="h-full"
      >
        <DropdownMenuLabel className="block">
          <div className="font-semibold text-sm">{userData.username}</div>
          <div className="font-thin text-muted-foreground text-xs">{userData.email}</div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={async () => {
            await signOut();
          }}
          className="flex items-center gap-3"
        >
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

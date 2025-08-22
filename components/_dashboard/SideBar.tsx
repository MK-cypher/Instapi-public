"use client";
import {sidebar} from "@/lib/consts";
import Link from "next/link";
import {usePathname} from "next/navigation";
import React from "react";
import {useSideBar} from "../context/SideBarContext";

export default function SideBar() {
  const pathname = usePathname();
  const {navOpen} = useSideBar();
  return (
    <div
      className={`md:w-40 space-y-2 max-md:bg-background max-md:z-50 max-md:fixed max-md:h-fit max-md:p-5 max-md:shadow-2xl transition-all duration-500 top-[73px] right-0 ${
        navOpen ? "max-md:translate-x-0" : "max-md:translate-x-full"
      }`}
    >
      {sidebar.map((item, i) => {
        const isActive =
          pathname === item.href ||
          (item.link === "APIs" &&
            pathname.startsWith("/dashboard") &&
            sidebar.slice(1).every((sidebarItem) => !pathname.startsWith(sidebarItem.href)));
        return (
          <Link
            href={item.href}
            key={i}
            className={`transition-all duration-200 flex items-center gap-2 px-4 py-2 rounded-sm hover:bg-secondary ${
              isActive ? "bg-secondary" : ""
            }`}
          >
            <item.icon size={16} />
            {item.link}
          </Link>
        );
      })}
    </div>
  );
}

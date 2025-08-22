"use client";
import React from "react";
import Logo from "../Logo";
import UserBtn from "../navbar/UserBtn";
import {useSideBar} from "../context/SideBarContext";
import Link from "next/link";

export default function Header({userData}: {userData: any}) {
  const {navOpen, setNavOpen} = useSideBar();
  {
  }
  return (
    <div className="container border-b p-3 flex justify-between items-center">
      <div className="logo">
        <Link href={"/"} className="">
          <img src="/full-logo.png" alt="Instapi" className="w-44" width={180} height={24} />
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <UserBtn userData={userData} />
        <div
          className="md:hidden max-md:z-[2] space-y-2 cursor-pointer transition-all duration-300"
          onClick={() => {
            setNavOpen(!navOpen);
          }}
        >
          <div
            className={`${
              navOpen ? "rotate-45 translate-y-[8px]" : ""
            } w-5 h-0.5 bg-foreground transition-all duration-300`}
          ></div>
          <div className={`${navOpen ? "hidden" : ""} w-7 h-0.5 bg-foreground transition-all duration-300`}></div>
          <div
            className={`${
              navOpen ? "-rotate-45 -translate-y-[2px]" : ""
            } w-5 h-0.5 bg-foreground transition-all duration-300`}
          ></div>
        </div>
      </div>
    </div>
  );
}

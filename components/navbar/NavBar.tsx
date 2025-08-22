"use client";

import {buttonVariants} from "@/components/ui/button";
import Link from "next/link";
import {useState} from "react";
import {ClassNameValue} from "tailwind-merge";
import CallToAction from "../CallToAction";
import NavLinks from "./NavLinks";
import UserBtn from "./UserBtn";
import {useUser} from "../context/UserContext";

const NavBar = ({className}: {className?: ClassNameValue}) => {
  const {user: userData} = useUser();
  const [navOpen, setNavOpen] = useState(false);

  const handleNavState = () => {
    setNavOpen(false);
  };

  return (
    <nav
      className={` ${
        navOpen ? "max-md:h-svh max-md:bg-background/90" : ""
      }  fixed w-full max-md:fixed max-md:w-lvw z-[2]  backdrop-filter backdrop-blur bg-opacity-90 overflow-hidden`}
    >
      <div className={`container wrapper flex items-center py-6 max-md:justify-between gap-3`}>
        <div className="logo max-md:z-[2]">
          <Link
            href={"/"}
            className="relative w-fit z-[2] flex items-center gap-2 max-md:fixed max-md:top-[12px] whitespace-nowrap"
          >
            <img src="/full-logo.png" alt="Instapi" className="w-44" width={180} height={32} />
          </Link>
        </div>
        <div className="flex items-center gap-4">
          {userData && (
            <div className="md:hidden md:ml-3 max-md:fixed max-md:top-[18px] max-md:right-20 flex items-center justify-center z-[2]">
              <UserBtn userData={userData} />
            </div>
          )}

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
        <div
          className={`${
            navOpen ? " max-md:right-0" : " max-md:-right-full"
          } gap-3 max-md:transition-all max-md:top-0 max-md:duration-300 max-md:fixed max-md:flex-col max-md:z-[1] max-md:h-svh max-md:justify-start max-md:p-28 max-md:gap-5 w-full flex justify-between items-center`}
        >
          <div className="flex justify-center w-full ">
            <ul className="nav-links mx-auto items-center flex gap-3 max-md:flex-col max-md:gap-10">
              <NavLinks handleNavState={handleNavState} />
            </ul>
          </div>
          <div>
            {!userData && (
              <Link className={buttonVariants({variant: "secondary"})} href={"/signin"}>
                sign in
              </Link>
            )}
          </div>
          <div className="flex-shrink-0">
            <CallToAction session={userData} />
          </div>
        </div>

        {userData && (
          <div className="max-md:hidden md:ml-3 max-md:fixed max-md:top-[18px] max-md:right-20 flex items-center justify-center z-[2]">
            <UserBtn userData={userData} />
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;

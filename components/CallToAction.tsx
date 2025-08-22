import Link from "next/link";
import {ReactNode} from "react";
import {ClassNameValue} from "tailwind-merge";
import {buttonVariants} from "./ui/button";

export default function CallToAction({
  children,
  className,
  session,
}: {
  children?: ReactNode | null;
  className?: ClassNameValue;
  session?: any;
}) {
  return (
    <>
      <Link className={` ${className} ${buttonVariants()}`} href={`${session ? "/dashboard" : "/signup"}`}>
        {session ? "Dashboard" : "Get Started"}
        {children}
      </Link>
    </>
  );
}

import Link from "next/link";
import React from "react";

export default function Logo() {
  return (
    <div className="logo max-md:z-[2]">
      <Link
        href={"/"}
        className="relative w-fit z-[2] flex items-center gap-2 max-md:fixed max-md:top-[12px] whitespace-nowrap"
      >
        <img src="/full-logo.png" alt="Instapi" className="w-44" width={180} height={32} />
      </Link>
    </div>
  );
}

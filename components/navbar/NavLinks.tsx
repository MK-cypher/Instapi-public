"use client";

import {navLinks} from "@/lib/consts";
import Link from "next/link";
import {useState} from "react";

export default function NavLinks({handleNavState}: {handleNavState: () => void}) {
  const [activeLink, setActiveLink] = useState(4);

  return (
    <>
      {navLinks.map((item, i) => (
        <li onClick={handleNavState} key={item.id}>
          <Link
            onClick={() => {
              setActiveLink(i);
            }}
            className={`${activeLink == i && "text-purple-500"} link link-underline`}
            href={item.url}
          >
            {item.title}
          </Link>
        </li>
      ))}
    </>
  );
}

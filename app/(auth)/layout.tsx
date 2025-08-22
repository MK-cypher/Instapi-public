import type {Metadata} from "next";
import Link from "next/link";
import "../globals.css";

export const metadata: Metadata = {
  title: "authentication",
  description: "",
};

export default async function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <>
      <nav className="py-5 left-0 top-0 fixed mx-auto w-full">
        <div className="container">
          <Link href={"/"} className="flex items-center gap-2 w-fit">
            <img src="/full-logo.png" alt="logo" className="w-40" />
          </Link>
        </div>
      </nav>
      {children}
    </>
  );
}

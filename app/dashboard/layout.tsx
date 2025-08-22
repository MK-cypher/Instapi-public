import Header from "@/components/_dashboard/Header";
import SideBar from "@/components/_dashboard/SideBar";
import {SideBarProvider} from "@/components/context/SideBarContext";
import {getUsers} from "@/lib/actions/users";
import type {Metadata} from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "",
};

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const userData = await getUsers();
  return (
    <>
      <SideBarProvider>
        <Header userData={userData} />
        <div className="container mt-10 flex gap-5 max-md:block relative">
          <SideBar />
          <main className="grow">{children}</main>
        </div>
      </SideBarProvider>
    </>
  );
}

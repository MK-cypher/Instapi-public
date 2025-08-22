import {FileProvider} from "@/components/context/FileContext";
import {UserProvider} from "@/components/context/UserContext";
import {ThemeProvider} from "@/components/theme-provider";
import {Toaster} from "@/components/ui/sonner";
import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import {getUser} from "./actions/users";
import "./globals.css";
import {metaDataConfig} from "@/lib/metaData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = metaDataConfig();

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const userData = await getUser();
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <UserProvider user={userData}>
          <FileProvider>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
              {children}
              <Toaster richColors />
            </ThemeProvider>
          </FileProvider>
        </UserProvider>
      </body>
    </html>
  );
}

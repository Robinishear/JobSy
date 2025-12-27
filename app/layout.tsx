import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SidebarHeader from "./SidebarHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JobSy - Dashboard",
  description: "Manage your jobs efficiently",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0b0d14]`}>
        <div className="flex min-h-screen">

          {/* Sidebar Section */}
          <aside className="fixed inset-y-0 left-0 z-50 transition-all duration-300">
            <SidebarHeader />
          </aside>

          {/* Main Area */}
          <div className="flex-1 flex flex-col transition-all duration-300 ml-0 lg:ml-72">

            <header className="sticky top-0 z-40">
              {/* <Navbar /> */}
            </header>

            <main className="p-4 md:p-8 mt-14 lg:mt-0">
              {children}
            </main>

          </div>
        </div>
      </body>
    </html>
  );
}
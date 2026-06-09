import { ReactNode } from "react";
import "../globals.css";
import { Poppins } from "next/font/google";
import { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";
import AdminHeader from "@/components/header/AdminHeader";
import AdminSidebar from "@/components/sidebar/AdminSidebar";
import AuthProvider from "@/components/lib/provider/AuthProvider";

const PoppinsSans = Poppins({
  variable: "--font-custom-sans",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Admin Dashboard || Corporate Web",
  description: "This is admin dashboard for a web profile",
};

export default function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html className={`${PoppinsSans.variable} antialiased h-full`}>
      <body>

        <AuthProvider>
          <section className="w-full h-screen flex flex-col">
          <AdminHeader />

          <section className="flex w-full h-full">
            <AdminSidebar />

            <section className="w-full m-5 rounded-md overflow-y-scroll bg-gray-100 p-5">
              {children}
            </section>
          </section>

          <footer className="w-full bg-gray-100 flex p-3 items-center justify-center">
            Admin Footer
          </footer>
        </section>

        </AuthProvider>
        
      </body>
    </html>
  );
}

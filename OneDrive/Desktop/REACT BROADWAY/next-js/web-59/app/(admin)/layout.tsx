import { ReactNode } from "react";
import "../globals.css";
import { Poppins } from "next/font/google";
import { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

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
        <section className="w-full h-screen flex flex-col">
          <header className="w-full bg-gray-100 shadow p-3">
            <section className="mx-10 flex justify-between items-center">
              <div>
                <Image src={"/logo.svg"} width={80} height={80} alt="logo" />
              </div>
              <div>
                <p>Sandesh Bhattrai</p>
              </div>
            </section>
          </header>

          <section className="flex w-full h-full">
            <aside className="w-1/5 bg-gray-200 p-7">
              <ul className="w-full bg-white">
                <li className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center">
                  icon
                  <Link href={"/admin"}>Dashboard</Link>
                </li>
                <li className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center">
                  icon
                  <Link href={"/admin/categories"}>Categories</Link>
                </li>
                <li className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center">
                  icon
                  <Link href={"/admin/brands"}>Brands</Link>
                </li>
                <li className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center">
                  icon
                  <Link href={"/admin/users"}>Users</Link>
                </li>
                <li className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center">
                  icon
                  <Link href={"/admin/orders"}>Orders</Link>
                </li>
                <li className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center">
                  icon
                  <Link href={"/admin/payments"}>Invoices</Link>
                </li>
                <li className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center">
                  icon
                  <Link href={"/admin/offers"}>Offers</Link>
                </li>
                <li className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center">
                  icon
                  <Link href={"/admin/pages"}>Pages</Link>
                </li>
              </ul>
            </aside>
            <section className="w-4/5 m-5 rounded-md overflow-y-scroll bg-gray-100 p-5">
              {children}
            </section>
          </section>

          <footer className="w-full bg-gray-100 flex p-3 items-center justify-center">
            Admin Footer
          </footer>
        </section>
      </body>
    </html>
  );
}

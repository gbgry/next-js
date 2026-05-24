import { ReactNode } from "react";
import "../globals.css";
import { Poppins } from "next/font/google";
import { Metadata } from "next";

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
          <header className="w-full bg-blue-950">Admin Header</header>
          <section>
            <aside>Sidebar</aside>
            {children}
          </section>
          <footer>Admin Footer</footer>
        </section>
      </body>
    </html>
  );
}

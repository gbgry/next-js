import { ReactNode } from "react";
// import "../globals.css";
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
        <header>Admin Header</header>
        <section>
          <aside>Sidebar</aside>
          {children}
        </section>
      </body>
      <footer>Admin Footer</footer>
    </html>
  );
}

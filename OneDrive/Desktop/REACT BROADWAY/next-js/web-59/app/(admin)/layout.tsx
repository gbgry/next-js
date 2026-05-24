import { ReactNode } from "react";
import "../globals.css";

export default function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html>
      <body>
        <header>Admin Header</header>
        <section>
          <aside>Sidebar</aside>
          {children}
        </section>
      </body>
      <footer>
        Admin Footer
      </footer>
    </html>
  );
}

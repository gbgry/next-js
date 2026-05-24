import { ReactNode } from "react";


export default function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}

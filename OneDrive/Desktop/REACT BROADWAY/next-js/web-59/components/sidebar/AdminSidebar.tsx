import Link from "next/link";
import React from "react";

export interface IAdminMenuFeature {
  icon: React.ReactNode;
  label: string;
  url: string;
  children: null;
}

const adminFeatures: Array<IAdminMenuFeature> = [
  { icon: <>Icon</>, label: "Dashboard", url: "/admin", children: null },
  {
    icon: <>Icon</>,
    label: "Categories",
    url: "/admin/categories",
    children: null,
  },
  { icon: <>Icon</>, label: "Brands", url: "/admin/brands", children: null },
  { icon: <>Icon</>, label: "Users", url: "/admin/users", children: null },
  {
    icon: <>Icon</>,
    label: "Products",
    url: "/admin/products",
    children: null,
  },
  { icon: <>Icon</>, label: "Orders", url: "/admin/orders", children: null },
  {
    icon: <>Icon</>,
    label: "Invoices",
    url: "/admin/invoices",
    children: null,
  },
  { icon: <>Icon</>, label: "Offers", url: "/admin/offers", children: null },
  { icon: <>Icon</>, label: "Pages", url: "/admin/pages", children: null },
];

export default function AdminSidebar() {
  return (
    <aside className="w-1/5 bg-gray-200 p-7">
      <ul className="w-full">
        {adminFeatures &&
          adminFeatures.map((row: IAdminMenuFeature) => (
            <li
              className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center"
              key={row.label}
            >
              {row.icon}
              <Link href={row.url}>{row.label}</Link>
            </li>
          ))}
      </ul>
    </aside>
  );
}

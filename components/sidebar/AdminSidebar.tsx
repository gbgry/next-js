import Link from "next/link";
import React from "react";
import { Icon } from "@iconify/react";

import { type IAdminMenuFeature } from "./SidebarContract";
import { SingleMenuItem } from "./SingleMenuItem";

const adminFeatures: Array<IAdminMenuFeature> = [
  {
    icon: <Icon icon={"hugeicons:home-07"} />,
    label: "Dashboard",
    url: "/admin",
    children: null,
  },
  {
    icon: <Icon icon={"wordpress:category"} />,
    label: "Categories",
    url: "/admin/categories",
    children: null,
  },
  {
    icon: <Icon icon={"material-symbols-light:branding-watermark-rounded"} />,
    label: "Brands",
    url: "/admin/brands",
    children: null,
  },
  {
    icon: <Icon icon={"hugeicons:user"} />,
    label: "Users",
    url: "/admin/users",
    children: null,
  },
  {
    icon: <Icon icon={"hugeicons:shopping-bag-02"} />,
    label: "Products",
    url: "/admin/products",
    children: null,
  },
  {
    icon: <Icon icon={"hugeicons:shopping-cart-01"} />,
    label: "Orders",
    url: "/admin/orders",
    children: null,
  },
  {
    icon: <Icon icon={"hugeicons:coins-dollar"} />,
    label: "Invoices",
    url: "/admin/invoices",
    children: null,
  },
  {
    icon: (
      <Icon
        icon={"material-symbols-light:featured-seasonal-and-gifts-rounded"}
      />
    ),
    label: "Offers",
    url: "/admin/offers",
    children: null,
  },
  {
    icon: <Icon icon={"hugeicons:files-02"} />,
    label: "Pages",
    url: "/admin/pages",
    children: null,
  },
];

export default function AdminSidebar() {
  return (
    <>
      <aside className="hidden lg:block lg:w-1/5 bg-gray-200 p-7">
        <ul className="w-full">
          {adminFeatures &&
            adminFeatures.map((row: IAdminMenuFeature) => (
              <SingleMenuItem row={row} key={row.label} />
            ))}
        </ul>
      </aside>
    </>
  );
}

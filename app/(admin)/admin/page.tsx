"use client";
import Gallery from "@/components/gallery/GalleryPage";
import { SlideshowLightbox } from "lightbox.js-react";

export default function AdminDashboard() {
  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full gap-5">
        <div className="w-full border bg-red-900 p-5 rounded-lg border-red-950 text-white items-center  font-extrabold">
          User KPI
        </div>
        <div className="w-full border bg-red-900 p-5 rounded-lg border-red-950 text-white items-center font-extrabold">
          Products KPI
        </div>
        <div className="w-full border bg-red-900 p-5 rounded-lg border-red-950 text-white items-center font-extrabold">
          Orders KPI
        </div>
        <div className="w-full border bg-red-900 p-5 rounded-lg border-red-950 text-white items-center  font-extrabold">
          Revenue KPI
        </div>
      </section>

      <Gallery />
    </>
  );
}

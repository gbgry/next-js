"use client";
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

      <section>
        <SlideshowLightbox className="container grid grid-cols-3 gap-2 mx-auto">
          <img
            className="w-full rounded"
            src="https://lkbkspro.s3.amazonaws.com/gallery-stock-mini/lg_6a04aac9-6514-47e8-8fec-12a00a30053e.jpg"
          />
          <img
            className="w-full rounded"
            src="https://source.unsplash.com/AYS2sSAMyhc/1400x1200"
          />
          <img
            className="w-full rounded"
            src="https://source.unsplash.com/Kk8mEQAoIpI/1600x1200"
          />
          <img
            className="w-full rounded"
            src="https://source.unsplash.com/HF3X2TWv1-w/1600x1200"
          />
        </SlideshowLightbox>
      </section>
    </>
  );
}

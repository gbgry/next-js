
'use client';
import { SlideshowLightbox } from "lightbox.js-react";

export default function Gallery() {
  return (
    <>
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

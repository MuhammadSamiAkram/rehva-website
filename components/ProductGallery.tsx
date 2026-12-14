"use client";

import { useState } from "react";
import ProductImage from "@/components/ProductImage";

export default function ProductGallery({ name, tone, images }: { name: string; tone: string; images: string[] }) {
  const [index, setIndex] = useState(0);
  const move = (offset: number) => setIndex((current) => (current + offset + images.length) % images.length);

  return (
    <div className="relative aspect-[3/4] overflow-hidden bg-stone">
      <ProductImage name={`${name}, photo ${index + 1} of ${images.length}`} tone={tone} src={images[index]} />
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => move(-1)}
            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-xl shadow transition-colors hover:bg-paper"
          >
            &larr;
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => move(1)}
            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-xl shadow transition-colors hover:bg-paper"
          >
            &rarr;
          </button>
          <span aria-live="polite" className="absolute bottom-3 right-3 rounded-full bg-paper/90 px-3 py-1 text-xs tabular-nums">
            {index + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}

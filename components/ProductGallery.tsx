"use client";

import { useRef, useState, type PointerEvent } from "react";
import ProductImage from "@/components/ProductImage";

type LensPosition = {
  left: number;
  top: number;
  backgroundSize: string;
  backgroundPosition: string;
};

export default function ProductGallery({ name, tone, images }: { name: string; tone: string; images: string[] }) {
  const [index, setIndex] = useState(0);
  const [lens, setLens] = useState<LensPosition | null>(null);
  const [magnifierEnabled, setMagnifierEnabled] = useState(true);
  const imageRef = useRef<HTMLDivElement>(null);
  const lensSize = 144;
  const zoom = 2.5;

  const setLensAt = (clientX: number, clientY: number) => {
    const bounds = imageRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const halfLens = lensSize / 2;
    const x = Math.min(Math.max(clientX - bounds.left, halfLens), bounds.width - halfLens);
    const y = Math.min(Math.max(clientY - bounds.top, halfLens), bounds.height - halfLens);

    setLens({
      left: x - halfLens,
      top: y - halfLens,
      backgroundSize: `${bounds.width * zoom}px ${bounds.height * zoom}px`,
      backgroundPosition: `${halfLens - x * zoom}px ${halfLens - y * zoom}px`,
    });
  };

  const move = (offset: number) => {
    setIndex((current) => (current + offset + images.length) % images.length);
    setLens(null);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (magnifierEnabled && event.pointerType !== "touch") setLensAt(event.clientX, event.clientY);
  };

  return (
    <div className="relative aspect-[3/4] overflow-hidden bg-stone">
      <div
        ref={imageRef}
        className="absolute inset-0 cursor-crosshair"
        onPointerMove={handlePointerMove}
        onPointerLeave={(event) => {
          if (event.pointerType !== "touch") setLens(null);
        }}
        onPointerDown={(event) => {
          if (magnifierEnabled && event.pointerType === "touch") setLensAt(event.clientX, event.clientY);
        }}
      >
        <ProductImage name={`${name}, photo ${index + 1} of ${images.length}`} tone={tone} src={images[index]} />
        {lens && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-10 h-36 w-36 rounded-sm border-2 border-paper shadow-xl"
            style={{
              left: lens.left,
              top: lens.top,
              backgroundImage: `url("${images[index]}")`,
              backgroundPosition: lens.backgroundPosition,
              backgroundRepeat: "no-repeat",
              backgroundSize: lens.backgroundSize,
            }}
          />
        )}
      </div>
      <button
        type="button"
        aria-label={magnifierEnabled ? "Hide image magnifier" : "Enable image magnifier"}
        aria-pressed={magnifierEnabled}
        onClick={() => {
          setMagnifierEnabled((enabled) => !enabled);
          setLens(null);
        }}
        className="absolute bottom-3 left-3 z-10 rounded-full bg-paper/90 px-3 py-1 text-xs shadow"
      >
        {magnifierEnabled ? "Hide magnifier" : "Enable magnifier"}
      </button>
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => move(-1)}
            className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-xl shadow transition-colors hover:bg-paper"
          >
            &larr;
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => move(1)}
            className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-xl shadow transition-colors hover:bg-paper"
          >
            &rarr;
          </button>
          <span aria-live="polite" className="absolute bottom-3 right-3 z-10 rounded-full bg-paper/90 px-3 py-1 text-xs tabular-nums">
            {index + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getProduct, products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import ProductGallery from "@/components/ProductGallery";

export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const chip = "border border-stone px-4 py-1.5 text-sm";
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 md:grid-cols-2">
      <ProductGallery name={p.name} tone={p.tone} images={p.images} />
      <div className="md:pt-8">
        <h1 className="font-display text-5xl">{p.name}</h1>
        <p className="mt-2 text-muted">{p.category}</p>
        <p className="mt-4 text-xl tabular-nums">{formatPrice(p.salePrice ?? p.price)}</p>
        <p className="mt-6 max-w-md text-muted">{p.description}</p>
        <p className="mt-8 text-sm">Size</p>
        <div className="mt-2 flex flex-wrap gap-2">{p.sizes.map((s) => (<span key={s} className={chip}>{s}</span>))}</div>
        {p.category === "Ready to wear" && (
          <details className="mt-3">
            <summary className="cursor-pointer text-sm underline underline-offset-4">View size chart</summary>
            <div className="mt-3 max-w-lg overflow-hidden border border-stone bg-paper">
              <Image
                src="/images/rehva-size-chart.png"
                alt="Rehva garment measurement chart for sizes extra small through extra large"
                width={2000}
                height={2550}
                className="h-auto w-full"
              />
            </div>
            <a href="/images/rehva-size-chart.png" target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm underline underline-offset-4">
              Open full-size chart
            </a>
          </details>
        )}
        <p className="mt-6 text-sm">Colour</p>
        <div className="mt-2 flex flex-wrap gap-2">{p.colours.map((c) => (<span key={c} className={chip}>{c}</span>))}</div>
        <button disabled className="mt-10 w-full cursor-not-allowed bg-brand/40 py-4 text-sm text-paper md:w-auto md:px-16">Add to bag (coming in Stage 4)</button>
      </div>
    </div>
  );
}

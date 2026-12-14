import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import ProductImage from "./ProductImage";

export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group block">
      <div className="aspect-[3/4] overflow-hidden bg-stone">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
          <ProductImage name={p.name} tone={p.tone} src={p.images[0]} />
        </div>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-[15px]">{p.name} <span className="text-muted">{p.category === "Unstitched" ? "Unstitched" : ""}</span></h3>
        <p className="text-[15px] tabular-nums">
          {p.salePrice ? (
            <>
              <span className="mr-2 text-muted line-through">{formatPrice(p.price)}</span>
              <span className="text-brand">{formatPrice(p.salePrice)}</span>
            </>
          ) : (
            formatPrice(p.price)
          )}
        </p>
      </div>
    </Link>
  );
}

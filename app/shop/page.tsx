import Link from "next/link";
import type { Metadata } from "next";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = { title: "Shop" };

export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string; sort?: string }> }) {
  const { category, sort } = await searchParams;
  let list = category ? products.filter((p) => p.category === category) : [...products];
  if (sort === "new") list = list.filter((p) => p.isNew);

  const chip = (active: boolean) => `border px-4 py-1.5 text-sm transition-colors ${active ? "border-brand bg-brand text-paper" : "border-stone hover:border-ink"}`;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-12">
      <h1 className="font-display text-5xl">{sort === "new" ? "New arrivals" : category ?? "Shop all"}</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/shop" className={chip(!category && !sort)}>All</Link>
        <Link href="/shop?sort=new" className={chip(sort === "new")}>New</Link>
        {categories.map((c) => (<Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className={chip(category === c)}>{c}</Link>))}
      </div>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
        {list.map((p) => (<ProductCard key={p.slug} product={p} />))}
      </div>
      {list.length === 0 && <p className="mt-10 text-muted">Nothing here yet. Try another category.</p>}
    </div>
  );
}

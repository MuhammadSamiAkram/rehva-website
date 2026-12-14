import Link from "next/link";
import { hero, statement } from "@/config/home";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";

export default function Home() {
  const featured = products.filter((p) => p.isNew).slice(0, 4);
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 pt-10 md:grid-cols-2 md:items-end md:pt-16">
        <div className="pb-4 md:pb-12">
          <p className="text-sm text-muted">{hero.eyebrow}</p>
          <h1 className="mt-3 font-display text-[22vw] leading-[0.85] text-brand md:text-[11rem]">{hero.title}</h1>
          <p className="mt-6 max-w-sm text-lg text-muted">{hero.subtitle}</p>
          <Link href={hero.cta.href} className="mt-8 inline-block bg-brand px-8 py-3.5 text-sm text-paper transition-colors hover:bg-ink">{hero.cta.label}</Link>
        </div>
        <div className="aspect-[4/5] bg-stone">
          <ProductImage name="Hero photo" tone="#C9D3C4" src={hero.image ?? undefined} />
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-display text-4xl">New arrivals</h2>
          <Link href="/shop?sort=new" className="text-sm underline underline-offset-4">View all</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {featured.map((p) => (<ProductCard key={p.slug} product={p} />))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-2xl px-5 text-center">
        <h2 className="font-display text-4xl">{statement.title}</h2>
        <p className="mt-4 text-lg text-muted">{statement.body}</p>
      </section>
    </>
  );
}

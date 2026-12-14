"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { mainNav } from "@/config/navigation";
import { site } from "@/config/site";

function BrandLogo({ className }: { className: string }) {
  return (
    <Link href="/" className={`relative block shrink-0 overflow-hidden rounded-full ${className}`} aria-label={`${site.name} home`}>
      <Image src="/images/rehva-logo.png" alt="" fill sizes="56px" className="object-cover" />
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const cartCount = 0; // wired to the real cart in Stage 4

  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-paper">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-5">
        <button
          className="inline-flex h-11 items-center justify-self-start rounded-full border border-stone bg-paper px-4 text-sm shadow-sm transition-colors hover:bg-stone md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          Menu
        </button>
        <nav className="hidden gap-7 text-sm md:flex" aria-label="Main">
          {mainNav.slice(0, 2).map((l) => (<Link key={l.label} href={l.href} className="hover:text-brand">{l.label}</Link>))}
        </nav>

        <div className="justify-self-center">
          <BrandLogo className="h-14 w-14" />
        </div>

        <div className="flex items-center justify-self-end gap-7 text-sm">
          <nav className="hidden gap-7 md:flex" aria-label="Categories">
            {mainNav.slice(2).map((l) => (<Link key={l.label} href={l.href} className="hover:text-brand">{l.label}</Link>))}
          </nav>
          <Link href="/shop" className="hover:text-brand" aria-label={`Bag, ${cartCount} items`}>Bag ({cartCount})</Link>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-paper" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-16 items-center justify-between border-b border-stone px-5">
            <BrandLogo className="h-14 w-14" />
            <button className="text-sm" onClick={() => setOpen(false)}>Close</button>
          </div>
          <nav className="flex flex-col gap-6 p-8 font-display text-3xl">
            {mainNav.map((l) => (<Link key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>))}
          </nav>
        </div>
      )}
    </header>
  );
}

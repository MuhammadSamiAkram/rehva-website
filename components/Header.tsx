"use client";
import Link from "next/link";
import { useState } from "react";
import { mainNav } from "@/config/navigation";
import { site } from "@/config/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const cartCount = 0; // wired to the real cart in Stage 4

  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-paper/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-5">
        <button className="justify-self-start text-sm md:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>Menu</button>
        <nav className="hidden gap-7 text-sm md:flex" aria-label="Main">
          {mainNav.slice(0, 2).map((l) => (<Link key={l.label} href={l.href} className="hover:text-brand">{l.label}</Link>))}
        </nav>

        <Link href="/" className="justify-self-center font-display text-3xl tracking-wide">{site.name}</Link>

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
            <span className="font-display text-3xl">{site.name}</span>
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

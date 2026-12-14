import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-stone">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:justify-between">
        <div>
          <Link href="/" className="relative block h-20 w-20 overflow-hidden rounded-full" aria-label={`${site.name} home`}>
            <Image src="/images/rehva-logo.png" alt="" fill sizes="80px" className="object-cover" />
          </Link>
          <p className="mt-2 max-w-xs text-sm text-muted">{site.tagline}</p>
        </div>
        <nav className="flex flex-col gap-2 text-sm" aria-label="Footer">
          {footerNav.map((l) => (<Link key={l.label} href={l.href} className="hover:text-brand">{l.label}</Link>))}
        </nav>
        <div className="text-sm text-muted">
          <p>{site.contactEmail}</p>
          <p>{site.phone}</p>
          <p className="mt-4">Cash on delivery across Pakistan.</p>
        </div>
      </div>
      <p className="border-t border-stone py-5 text-center text-xs text-muted">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}

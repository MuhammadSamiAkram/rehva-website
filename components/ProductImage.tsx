// Placeholder image block. When you have photos, pass `src` and it uses them.
// (Stage 3 switches this to optimised Cloudinary images.)
export default function ProductImage({ name, tone, src, className = "" }: { name: string; tone: string; src?: string; className?: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} className={`h-full w-full object-cover ${className}`} />;
  }
  return (
    <div className={`flex h-full w-full items-end p-4 ${className}`} style={{ background: tone }} role="img" aria-label={`${name} (photo coming soon)`}>
      <span className="font-display text-2xl text-ink/40">{name}</span>
    </div>
  );
}

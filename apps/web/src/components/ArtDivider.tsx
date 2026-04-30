// Full-bleed Asian-art band, used between sections to break the rhythm
// like inApp's wave/mountain panels. Caller passes the public-domain
// image URL and a small caption. The strip clamps height so the page
// doesn't get a giant photo block on tall viewports.

export default function ArtDivider({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <section aria-hidden={!caption} className="relative">
      <div className="relative w-full h-44 sm:h-56 lg:h-64 overflow-hidden">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Top + bottom fades blend the band into adjacent dark sections. */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-ink-900 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink-900 to-transparent"
        />
      </div>
      {caption && (
        <div className="max-w-6xl mx-auto px-6">
          <p className="-mt-7 relative text-xs text-slate-300/80 tracking-wider">
            {caption}
          </p>
        </div>
      )}
    </section>
  );
}

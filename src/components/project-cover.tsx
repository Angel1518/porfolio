// A project's cover, or a quiet typographic placeholder when there is none (never an empty image box).
export function ProjectCover({
  src,
  title,
  priority = false,
}: {
  src: string;
  title: string;
  priority?: boolean;
}) {
  if (src) {
    return priority ? (
      <img alt={title} className="size-full object-cover" fetchPriority="high" src={src} />
    ) : (
      <img alt={title} className="size-full object-cover" loading="lazy" src={src} />
    );
  }
  return (
    <div className="relative flex size-full items-end overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200 p-6">
      <div aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full border border-zinc-300" />
      <div aria-hidden className="absolute -right-2 -top-2 size-28 rounded-full border border-zinc-300" />
      <span aria-hidden className="absolute right-8 top-8 size-3 rounded-full bg-accent" />
      <span className="relative line-clamp-3 break-words font-display text-xl font-light tracking-tight text-zinc-800">
        {title}
      </span>
    </div>
  );
}

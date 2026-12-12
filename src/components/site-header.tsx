import Link from 'next/link';

import { getPublicData } from '@/lib/public-data';
import { hasShell, site } from '@/lib/site';

const link =
  'rounded-full px-3 py-2 text-sm text-zinc-700 transition-colors hover:text-zinc-950 hover:bg-zinc-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40';
const quiet =
  'rounded-full px-3 py-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40';

// Shared header: a thin, airy bar. Sign-in is discreet (only the owner needs it).
export async function SiteHeader() {
  if (!hasShell()) return null;
  const { content } = await getPublicData();
  const hasContact = !!(content.whatsapp || content.email || content.instagram || content.linkedin);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const links = site.nav.filter((l) => hasContact || l.href !== '/#contacto');
  const items = (
    <>
      {links.map((l) => (
        <a className={link} href={`${basePath}${l.href}`} key={l.href}>
          {l.label}
        </a>
      ))}
      {content.linkedin ? (
        <a
          className={quiet}
          href={content.linkedin}
          rel="noopener noreferrer"
          target="_blank"
        >
          LinkedIn ↗
        </a>
      ) : null}
    </>
  );
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          className="flex min-w-0 items-center gap-2.5 font-display text-base font-medium tracking-tight text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          href="/"
        >
          {site.logo ? (
            <img alt="" className="h-8 w-auto" src={site.logo} />
          ) : (
            <span aria-hidden className="size-2.5 rounded-full bg-accent" />
          )}
          <span className="truncate">{content.siteName}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">{items}</nav>
        <details className="relative md:hidden">
          <summary
            aria-label="Menú"
            className="cursor-pointer list-none rounded-full border border-zinc-300 p-2 text-zinc-900 transition-colors hover:bg-zinc-900/5 [&::-webkit-details-marker]:hidden"
          >
            <svg aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M4 9h16M4 15h16" strokeLinecap="round" />
            </svg>
          </summary>
          <nav className="absolute right-0 mt-2 grid w-56 gap-1 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl">
            {items}
          </nav>
        </details>
      </div>
    </header>
  );
}

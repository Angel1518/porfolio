import Link from 'next/link';

import { getPublicData } from '@/lib/public-data';
import { hasShell, site } from '@/lib/site';

export async function SiteFooter() {
  if (!hasShell()) return null;
  const { content } = await getPublicData();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const hasContact = !!(content.whatsapp || content.email || content.instagram || content.linkedin);
  return (
    <footer className="border-t border-zinc-200 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-12 pb-28 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="flex items-center gap-2.5 font-display text-lg font-medium tracking-tight text-zinc-950">
            {site.logo ? (
              <img alt="" className="h-7 w-auto" src={site.logo} />
            ) : (
              <span aria-hidden className="size-2.5 rounded-full bg-accent" />
            )}
            {content.siteName}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-600">
            {content.footerText}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-600">
          {site.nav.filter((l) => hasContact || l.href !== '/#contacto').map((l) => (
            <a className="transition-colors hover:text-zinc-950" href={`${basePath}${l.href}`} key={l.href}>
              {l.label}
            </a>
          ))}
          <span>© {new Date().getFullYear()} {content.siteName}</span>
        </div>
      </div>
    </footer>
  );
}

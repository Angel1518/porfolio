import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Reveal } from '@/components/motion/reveal';
import { Tilt } from '@/components/motion/tilt';
import { ProjectCover } from '@/components/project-cover';
import { whatsappUrl } from '@/lib/content';
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-data';
import { splitTags } from '@/lib/projects';
import { getPublicData } from '@/lib/public-data';
import { WhatsAppButton, WhatsAppIcon } from '@/components/whatsapp-button';

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

const getProject = (slug: string) => PORTFOLIO_PROJECTS.find((p) => p.slug === slug) ?? null;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return { title: 'Proyecto no encontrado' };
  return { title: p.title, description: p.summary };
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  const { content } = await getPublicData();
  if (!p) notFound();
  const wa = whatsappUrl(content, `Hola, he visto tu proyecto «${p.title}» y me gustaría hablar contigo.`);
  const tags = splitTags(p.tags);
  const paragraphs = p.description
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const facts = [
    ['Cliente', p.client],
    ['Año', p.year ? String(p.year) : ''],
    ['Categoría', p.category],
  ].filter(([, v]) => v);

  return (
    <main className="overflow-x-clip pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <Link
          className="inline-flex items-center gap-2 rounded-full px-1 py-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          href="/#proyectos"
        >
          <svg aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M19 12H5m6-6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Todos los proyectos
        </Link>
        <header className="rise-in mt-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
            {p.category ? <span>{p.category}</span> : null}
            {p.featured ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-3 py-0.5 text-xs font-medium text-zinc-900">
                <span className="size-1.5 rounded-full bg-accent" />
                Destacado
              </span>
            ) : null}
          </div>
          <h1 className="mt-4 break-words font-display text-4xl font-light leading-[1.08] tracking-tight text-zinc-950 sm:text-6xl">
            {p.title}
          </h1>
          {p.summary ? <p className="mt-6 max-w-prose text-lg leading-8 text-zinc-600">{p.summary}</p> : null}
        </header>
        <div className="rise-in mt-12 [animation-delay:150ms]">
          <Tilt className="rounded-[2rem]" max={4}>
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-zinc-100 shadow-[0_50px_80px_-40px_rgb(0_0_0/0.45)] ring-1 ring-black/5 sm:aspect-[16/9]">
              <ProjectCover priority src={p.coverUrl} title={p.title} />
            </div>
          </Tilt>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-10 px-4 sm:mt-24 sm:px-6 lg:grid-cols-3 lg:gap-16">
        <Reveal className="min-w-0 lg:col-span-2">
          <h2 className="font-display text-2xl font-light tracking-tight text-zinc-950 sm:text-3xl">
            El proyecto<span className="text-accent">.</span>
          </h2>
          <div className="mt-6 max-w-prose space-y-5 break-words text-base leading-7 text-zinc-700">
            {paragraphs.length > 0 ? (
              paragraphs.map((t, i) => (
                <p className="whitespace-pre-line" key={i}>
                  {t}
                </p>
              ))
            ) : (
              <p className="text-zinc-600">Pronto añadiré más detalles sobre este proyecto.</p>
            )}
          </div>
        </Reveal>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Reveal delay={120}>
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.3)]">
              <p className="font-display text-base font-normal tracking-tight text-zinc-950">Ficha</p>
              <dl className="mt-4 divide-y divide-zinc-200">
                {facts.map(([k, v]) => (
                  <div className="flex justify-between gap-4 py-3" key={k}>
                    <dt className="text-sm text-zinc-500">{k}</dt>
                    <dd className="min-w-0 break-words text-right text-sm font-medium text-zinc-900">{v}</dd>
                  </div>
                ))}
                {tags.length > 0 ? (
                  <div className="py-3">
                    <dt className="text-sm text-zinc-500">Etiquetas</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {tags.map((t) => (
                        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-700" key={t}>
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
              {p.linkUrl ? (
                <a
                  className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                  href={p.linkUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Ver proyecto
                  <svg aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ) : null}
              {wa ? (
                <a
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-900 transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30"
                  href={wa}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon className="size-4" />
                  Quiero algo parecido
                </a>
              ) : null}
            </div>
          </Reveal>
        </aside>
      </div>
      <WhatsAppButton />
    </main>
  );
}

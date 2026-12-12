import Link from 'next/link';

import { HeroStage } from '@/components/motion/hero-stage';
import { Reveal } from '@/components/motion/reveal';
import { Tilt } from '@/components/motion/tilt';
import { ProjectCover } from '@/components/project-cover';
import { whatsappUrl } from '@/lib/content';
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-data';
import { splitTags } from '@/lib/projects';
import { getPublicData } from '@/lib/public-data';
import { WhatsAppButton, WhatsAppIcon } from '@/components/whatsapp-button';

export default async function Home() {
  const { content: c } = await getPublicData();
  const shown = PORTFOLIO_PROJECTS;
  const wa = whatsappUrl(c);
  const aboutParagraphs = c.aboutText.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);
  const hasContact = !!(wa || c.email || c.instagram || c.linkedin);
  const hero = shown.find((p) => p.featured && p.coverUrl) ?? shown.find((p) => p.coverUrl);
  const year = new Date().getFullYear();
  const meta = (p: { category: string | null; year: number | null }) => [p.category, p.year].filter(Boolean).join(' · ');
  const stage = hero
    ? [hero, ...shown.filter((p) => p.id !== hero.id && p.coverUrl).slice(0, 2)].map((p) => ({
        slug: p.slug,
        title: p.title,
        coverUrl: p.coverUrl,
        meta: meta(p),
      }))
    : [];

  return (
    <main className="overflow-x-clip">
      {/* Hero: words on the left, a 3D stack of covers on the right */}
      <section className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
        />
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-16 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="rise-in min-w-0">
            <p className="flex items-center gap-2 text-sm text-zinc-600">
              <span className="size-1.5 rounded-full bg-accent" />
              {c.heroEyebrow} {year}
            </p>
            <h1 className="mt-6 break-words font-display text-[2.6rem] font-light leading-[1.05] tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl">
              {c.heroTitle} {c.heroHighlight ? <span className="font-medium">{c.heroHighlight}</span> : null}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-zinc-600">
              {c.heroText}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                className="group inline-flex items-center gap-3 rounded-full bg-brand py-3 pl-6 pr-3 text-sm font-medium text-white transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                href="#proyectos"
              >
                {c.heroButton}
                <span className="flex size-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-y-0.5">
                  <svg aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="M12 5v14m-6-6 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <span className="text-sm text-zinc-600">
                {`${shown.length} proyectos destacados`}
              </span>
            </div>
          </div>
          {stage.length > 0 ? (
            <div className="rise-in [animation-delay:200ms]">
              <HeroStage items={stage} />
            </div>
          ) : null}
        </div>
      </section>

      {/* Projects */}
      <section className="scroll-mt-20 border-t border-zinc-200 bg-white py-16 sm:py-24" id="proyectos">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-light tracking-tight text-zinc-950 sm:text-5xl">
              {c.projectsTitle}
              <span className="text-accent">.</span>
            </h2>
            <p className="text-sm text-zinc-600">{c.projectsSubtitle}</p>
          </Reveal>

          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-2">
              {shown.map((p, i) => {
                const tags = splitTags(p.tags);
                return (
                  <li className="min-w-0" key={p.id}>
                    <Reveal delay={(i % 3) * 90}>
                      <Link
                        className="group block rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                        href={`/proyectos/${p.slug}`}
                      >
                        <Tilt className="rounded-3xl">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-zinc-100 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)] ring-1 ring-black/5 transition-shadow duration-500 group-hover:shadow-[0_40px_60px_-28px_rgb(0_0_0/0.45)]">
                            <div className="size-full transition-transform duration-700 group-hover:scale-[1.05]">
                              <ProjectCover src={p.coverUrl} title={p.title} />
                            </div>
                          </div>
                          {p.featured ? (
                            <span className="pop absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-900 shadow-sm backdrop-blur">
                              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />
                              Destacado
                            </span>
                          ) : null}
                        </Tilt>
                        <div className="mt-5 flex items-start justify-between gap-4 px-1">
                          <div className="min-w-0">
                            <h3 className="break-words font-display text-lg font-normal leading-snug tracking-tight text-zinc-950">
                              {p.title}
                            </h3>
                            {meta(p) ? <p className="mt-1 text-sm text-zinc-500">{meta(p)}</p> : null}
                          </div>
                          <span
                            aria-hidden
                            className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                          >
                            <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        </div>
                        {p.summary ? <p className="mt-2 line-clamp-2 px-1 text-sm leading-6 text-zinc-600">{p.summary}</p> : null}
                        {tags.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-1.5 px-1">
                            {tags.map((t) => (
                              <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-700" key={t}>
                                {t}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </Link>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
        </div>
      </section>

      {/* About: a dark, deep panel */}
      <section className="scroll-mt-20 bg-paper px-4 py-16 sm:px-6 sm:py-24" id="sobre-mi">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-zinc-950 px-6 py-14 text-zinc-100 sm:px-12 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 [perspective:800px] sm:size-[28rem]">
            <div className="orbit absolute inset-0 rounded-full border border-white/15">
              <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-accent" />
            </div>
          </div>
          <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 size-48 [perspective:800px] sm:size-72">
            <div className="orbit absolute inset-0 rounded-full border border-white/10 [animation-direction:reverse]" />
          </div>
          <div className="relative grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-end">
            <div>
              {c.aboutPhotoUrl ? (
                <img
                  alt=""
                  className="mb-8 size-28 rounded-full object-cover ring-4 ring-white/10 sm:size-36"
                  loading="lazy"
                  src={c.aboutPhotoUrl}
                />
              ) : null}
              <h2 className="break-words font-display text-3xl font-light tracking-tight sm:text-5xl">
                {c.aboutTitle}
                <span className="text-accent">.</span>
              </h2>
            </div>
            <div className="max-w-prose">
              {aboutParagraphs.map((t, i) => (
                <p className={`text-lg leading-8 text-zinc-300 ${i ? 'mt-4' : ''}`} key={i}>
                  {t}
                </p>
              ))}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  className="inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent"
                  href={hasContact ? '#contacto' : '#proyectos'}
                >
                  {hasContact ? 'Contactar' : 'Volver a los proyectos'}
                </a>
                <a
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 underline decoration-white/30 underline-offset-8 transition-colors hover:text-white"
                  href="https://vivirdeia.com"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Academia Vivir de IA (Tobías Carmona) ↗
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact: WhatsApp first, then e-mail and social links */}
      {hasContact ? (
        <section className="scroll-mt-16 bg-paper px-4 pb-20 sm:px-6 sm:pb-28" id="contacto">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="break-words font-display text-3xl font-light tracking-tight text-zinc-950 sm:text-5xl">
              {c.contactTitle}
              <span className="text-accent">.</span>
            </h2>
            {c.contactText ? <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-zinc-600">{c.contactText}</p> : null}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {wa ? (
                <a
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-white shadow-[0_20px_40px_-16px_rgb(37_211_102/0.7)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
                  href={wa}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon />
                  Escríbeme por WhatsApp
                </a>
              ) : null}
              {c.linkedin ? (
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A66C2] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#004182] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0A66C2]/40"
                  href={c.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn ↗
                </a>
              ) : null}
              {c.whatsapp ? (
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-sm font-medium text-zinc-900 transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                  href={`tel:+${c.whatsapp.replace(/\D/g, '')}`}
                >
                  📞 +34 601 09 26 06
                </a>
              ) : null}
              {c.email ? (
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-sm font-medium text-zinc-900 transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                  href={`mailto:${c.email}`}
                >
                  {c.email}
                </a>
              ) : null}
            </div>
            {c.instagram ? (
              <div className="mt-6 flex justify-center gap-5 text-sm text-zinc-600">
                <a className="underline-offset-4 hover:text-zinc-950 hover:underline" href={c.instagram} rel="noopener noreferrer" target="_blank">
                  Instagram
                </a>
              </div>
            ) : null}
          </Reveal>
        </section>
      ) : null}
      <WhatsAppButton />
    </main>
  );
}

'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

import { ProjectCover } from '@/components/project-cover';

type Item = { slug: string; title: string; coverUrl: string; meta: string };

// A 3D stack of project covers: the newest featured one in front, up to two behind it in depth.
// The whole stage turns gently with the pointer (desktop) and floats; static with reduced motion.
export function HeroStage({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `rotateX(${8 - y * 10}deg) rotateY(${-14 + x * 16}deg)`;
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const [front, ...back] = items;
  if (!front) return null;

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] [perspective:1400px] sm:max-w-md">
      {/* orbit ring in the floor plane */}
      <div aria-hidden className="pointer-events-none absolute inset-[-12%] [perspective:900px]">
        <div className="orbit absolute inset-0 rounded-full border border-zinc-300">
          <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-accent" />
        </div>
      </div>
      <div
        className="relative size-full transition-transform duration-700 ease-out [transform-style:preserve-3d] [transform:rotateX(8deg)_rotateY(-14deg)]"
        ref={ref}
      >
        {back.slice(0, 2).map((b, i) => (
          <div
            aria-hidden
            className="absolute inset-[8%] [transform-style:preserve-3d]"
            key={b.slug}
            style={{
              transform: i === 0 ? 'translate3d(22%, -12%, -180px)' : 'translate3d(-20%, 10%, -90px)',
            }}
          >
            <div
              className={`size-full overflow-hidden rounded-2xl bg-zinc-200 opacity-90 shadow-xl ${i === 0 ? 'float-b' : 'float-a'}`}
            >
              <ProjectCover src={b.coverUrl} title={b.title} />
            </div>
          </div>
        ))}
        {back.length === 0
          ? [0, 1].map((i) => (
              <div
                aria-hidden
                className="absolute inset-[8%] rounded-2xl border border-zinc-300 bg-white/60"
                key={i}
                style={{ transform: i === 0 ? 'translate3d(16%, -10%, -160px)' : 'translate3d(-14%, 8%, -80px)' }}
              />
            ))
          : null}
        <div className="float-a absolute inset-0 [transform-style:preserve-3d]">
          <Link
            className="group block size-full overflow-hidden rounded-2xl bg-zinc-900 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45)] ring-1 ring-black/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/50"
            href={`/proyectos/${front.slug}`}
          >
            <div className="size-full transition-transform duration-700 group-hover:scale-[1.04]">
              <ProjectCover priority src={front.coverUrl} title={front.title} />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pt-16 text-white">
              <p className="text-xs text-white/75">{front.meta}</p>
              <p className="mt-1 truncate font-display text-lg">{front.title}</p>
            </div>
          </Link>
          <span className="pop absolute -right-3 top-6 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white shadow-lg sm:-right-6">
            Último trabajo
          </span>
        </div>
      </div>
    </div>
  );
}

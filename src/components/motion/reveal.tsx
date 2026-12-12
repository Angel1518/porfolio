'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

// Fades and un-tilts its children into place (translateZ + rotateX) when scrolled into view.
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.setAttribute('data-shown', '');
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`reveal ${className}`} ref={ref} style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

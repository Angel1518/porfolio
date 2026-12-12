import { whatsappUrl } from '@/lib/content';
import { getPublicData } from '@/lib/public-data';

export function WhatsAppIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg aria-hidden className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.58-.35M12.05 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.2-3.6.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.05c0-5.24 4.27-9.5 9.52-9.5a9.46 9.46 0 0 1 6.73 2.79 9.43 9.43 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5m8.1-17.6A11.38 11.38 0 0 0 12.04.55C5.73.55.6 5.68.6 11.98c0 2.02.52 3.98 1.53 5.71L.5 23.6l6.05-1.59a11.4 11.4 0 0 0 5.46 1.4h.01c6.3 0 11.43-5.13 11.44-11.43 0-3.06-1.19-5.93-3.35-8.09" />
    </svg>
  );
}

// Floating "write me on WhatsApp" button for public pages; nothing when the owner set no number.
export async function WhatsAppButton() {
  const { content } = await getPublicData();
  const url = whatsappUrl(content);
  if (!url) return null;
  return (
    <a
      aria-label="Escríbeme por WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_20px_40px_-12px_rgb(0_0_0/0.4)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6"
      href={url}
      rel="noopener noreferrer"
      target="_blank"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden pr-1 text-sm font-medium sm:inline">Escríbeme</span>
    </a>
  );
}

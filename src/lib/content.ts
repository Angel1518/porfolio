// The site's editable texts, about photo and contact details (saved as JSON in site_content, row 'main').
// Every field has a default, so a missing or older row still shows a complete site.
export const contentDefaults = {
  siteName: 'Mi Porfolio',
  siteDescription: 'Porfolio de proyectos: trabajos, casos y piezas seleccionadas.',
  heroEyebrow: 'Porfolio',
  heroTitle: 'Ideas que toman',
  heroHighlight: 'forma',
  heroText: 'Una selección de proyectos con su historia, su proceso y su resultado. Menos ruido, más trabajo.',
  heroButton: 'Ver proyectos',
  projectsTitle: 'Proyectos',
  projectsSubtitle: 'Del más reciente al más antiguo',
  aboutTitle: 'Sobre mí',
  aboutText:
    'Me gusta empezar por una buena pregunta y terminar con algo que funcione. Este porfolio es mi cuaderno de trabajo: lo voy llenando con los proyectos de los que me siento más orgulloso, para que veas cómo pienso y lo que sé hacer.',
  aboutPhotoUrl: '',
  aboutPhotoKey: '',
  contactTitle: 'Hablemos',
  contactText: '¿Tienes un proyecto en mente? Escríbeme y te respondo lo antes posible.',
  whatsapp: '',
  whatsappMessage: 'Hola, he visto tu porfolio y me gustaría hablar contigo.',
  email: '',
  instagram: '',
  linkedin: '',
  footerText: 'Proyectos seleccionados, contados con calma y sin ruido.',
};

export type SiteContent = typeof contentDefaults;
export type ContentKey = keyof SiteContent;

export function parseContent(json: string | null | undefined): SiteContent {
  let saved: Record<string, unknown> = {};
  try {
    saved = json ? (JSON.parse(json) as Record<string, unknown>) : {};
  } catch {
    saved = {};
  }
  const out = { ...contentDefaults };
  for (const k of Object.keys(contentDefaults) as ContentKey[]) {
    if (typeof saved[k] === 'string') out[k] = saved[k] as string;
  }
  return out;
}

/** wa.me link with the owner's number (digits only) and the default message; '' when no number is set. */
export function whatsappUrl(c: SiteContent, text = c.whatsappMessage): string {
  const digits = c.whatsapp.replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

import type { SiteContent } from './content';

export interface PortfolioCategory {
  id: string;
  name: string;
  slug: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  categoryId: string;
  year: number;
  client: string;
  tags: string;
  linkUrl: string;
  coverUrl: string;
  featured: boolean;
}

export const PORTFOLIO_CONTENT: SiteContent = {
  siteName: 'Ángel Hidalgo',
  siteDescription:
    'Porfolio de Ángel Hidalgo Montiano: Ingeniería Eléctrica y Electrónica, Automatización Industrial y creación de productos SaaS y apps con IA (Vibe Coding).',
  heroEyebrow: 'Ingeniería · Automatización · Vibe Coding',
  heroTitle: 'Ideas que toman',
  heroHighlight: 'forma',
  heroText:
    'Graduado en Ingeniería Eléctrica y Electrónica (UJI) con base en Automatización y Robótica Industrial. Diseño y construyo aplicaciones web, SaaS y asistentes de IA de principio a fin.',
  heroButton: 'Ver proyectos',
  projectsTitle: 'Proyectos',
  projectsSubtitle: 'Del más reciente al más antiguo',
  aboutTitle: 'Sobre mí y formación',
  aboutText: `Soy Ángel Hidalgo Montiano (Valencia). Graduado en Ingeniería Eléctrica con especialización en Electrónica por la Universitat Jaume I (UJI), tras completar la Formación Profesional de Grado Superior en Automatización y Robótica Industrial y Grado Medio en Instalaciones Eléctricas y Automáticas en el IES Salvador Gadea.

Además, me he formado en la academia Vivir de IA de Tobías Carmona, especializada en Vibe Coding y creación de productos digitales con Inteligencia Artificial.

Aplico mi mentalidad de ingeniería y sistemas al desarrollo ágil de software asistido por IA: diseño, construyo y llevo a producción aplicaciones web y plataformas SaaS completas con Next.js, TypeScript, bases de datos PostgreSQL/Supabase, pasarelas de pago Stripe y automatización por WhatsApp.`,
  aboutPhotoUrl: '',
  aboutPhotoKey: '',
  contactTitle: 'Hablemos',
  contactText:
    '¿Tienes un proyecto en mente o buscas perfil de ingeniería / desarrollo ágil de producto? Escríbeme por WhatsApp, teléfono, correo o conecta conmigo en LinkedIn.',
  whatsapp: '34601092606',
  whatsappMessage: 'Hola Ángel, he visto tu porfolio y me gustaría hablar contigo.',
  email: 'rangelus32@gmail.com',
  instagram: '',
  linkedin: 'https://www.linkedin.com/in/angel-hidalgo-montiano/',
  footerText: 'Ingeniería eléctrica, automatización y productos digitales creados con IA.',
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: 'cat-apps', name: 'Apps & Movilidad', slug: 'apps' },
  { id: 'cat-saas', name: 'SaaS & Negocios', slug: 'saas' },
];

/** Ordenados del más reciente (A TU RITMO) al más antiguo (CiclIO). */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'p-aturitmo',
    slug: 'a-tu-ritmo',
    title: 'A TU RITMO',
    summary:
      'App social para corredores: mapa de quedadas por ritmo y localidad, clubes, retos, ranking por puntos, rutas GPS por calles y conexión con Strava.',
    description: `A TU RITMO es mi proyecto más reciente: una aplicación web y móvil pensada para que cualquier corredor encuentre gente de su mismo ritmo y zona sin complicaciones.

Incluye un mapa interactivo con quedadas filtrables por distancia, ritmo (min/km) y radio geográfico, gestión de clubes presenciales y online, retos abiertos y de club, sistema de puntos y ranking semanal/mensual, e historial de actividades con splits por kilómetro.

Además integra un generador de formas y rutas GPS que ajusta recorridos a calles reales, seguimiento de carrera en vivo, foro de rutas y sincronización con Strava sobre PostgreSQL en Supabase.`,
    category: 'Apps & Movilidad',
    categoryId: 'cat-apps',
    year: 2026,
    client: 'Proyecto propio',
    tags: 'Next.js, TypeScript, Supabase, Leaflet, GPS, Strava, Vibe Coding',
    linkUrl: '',
    coverUrl: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/covers/a-tu-ritmo.jpg?v=2`,
    featured: true,
  },
  {
    id: 'p-taller',
    slug: 'agenda-taller',
    title: 'Agenda Taller',
    summary:
      'SaaS B2B para talleres mecánicos: reservas online con QR, agenda en tiempo real por mecánico y elevador, y recepcionista con IA por WhatsApp 24/7.',
    description: `Plataforma SaaS multiempresa en producción diseñada para digitalizar talleres mecánicos en España (200 € de implementación inicial + 49 €/mes IVA incluido, con 7 días de prueba gratis).

Los clientes del taller pueden reservar online mediante enlace o código QR, o escribir directamente por WhatsApp donde un asistente de IA consulta huecos reales (en tramos de 5 minutos, teniendo en cuenta varios mecánicos y elevadores en paralelo), agenda, mueve o cancela citas y avisa en rojo al equipo cuando hace falta atención humana.

Incluye panel de órdenes de trabajo, fichas de vehículos, avisos de coche listo y recordatorios por WhatsApp (Twilio + Meta), autenticación con código OTP por correo, facturación con Stripe (IVA 21% incluido, plan mensual/anual, prueba gratuita de 7 días y referidos) y panel de Super Admin.`,
    category: 'SaaS & Negocios',
    categoryId: 'cat-saas',
    year: 2026,
    client: 'SaaS B2B en producción',
    tags: 'Next.js, Supabase, Stripe, Twilio WhatsApp, OpenRouter IA, Better Auth',
    linkUrl: 'https://taller-saas-jet.vercel.app',
    coverUrl: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/covers/agenda-taller.jpg`,
    featured: false,
  },
  {
    id: 'p-peluquerias',
    slug: 'agenda-peluquerias',
    title: 'Agenda Peluquerías',
    summary:
      'Software de citas y gestión para peluquerías y salones de belleza con agenda por estilista, lista de espera, valoraciones y asistente de WhatsApp.',
    description: `Solución SaaS enfocada en peluquerías, barberías y centros de estética para eliminar citas perdidas y llamadas constantes.

Permite gestionar la agenda por estilista y cabina, definir duración exacta de cada tratamiento, activar lista de espera automática cuando se cancela un hueco, enviar recordatorios el día anterior por WhatsApp y recoger valoraciones tras la visita.`,
    category: 'SaaS & Negocios',
    categoryId: 'cat-saas',
    year: 2026,
    client: 'Plantilla SaaS vertical',
    tags: 'Next.js, Drizzle ORM, WhatsApp IA, Reservas Online, SaaS',
    linkUrl: '',
    coverUrl: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/covers/agenda-peluquerias.jpg`,
    featured: false,
  },
  {
    id: 'p-ciclio',
    slug: 'ciclio',
    title: 'CiclIO',
    summary:
      'Sistema SaaS sencillo para tiendas de alquiler (bicis, scooters, kayaks…): reservas online 24/7 sin comisiones, flota, contratos digitales y fianzas con Stripe.',
    description: `CiclIO es una plataforma SaaS en producción pensada para tiendas de alquiler que quieren dejar atrás el WhatsApp y el Excel.

Reúne en un solo sistema reservas online 24/7 con disponibilidad real por unidad y fecha, control total de flota por modelo o talla, entregas y devoluciones del día, contratos digitales firmados desde el móvil (check-in) y gestión de cobros y fianzas reembolsables con Stripe, sin cobrar comisión por reserva.`,
    category: 'SaaS & Negocios',
    categoryId: 'cat-saas',
    year: 2025,
    client: 'SaaS en producción (ciclio.es)',
    tags: 'Next.js, Supabase, Stripe, Contratos Digitales, Fianzas, SaaS',
    linkUrl: 'https://www.ciclio.es',
    coverUrl: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/covers/ciclio.jpg?v=2`,
    featured: false,
  },
];

export const site = {
  name: 'Ángel Hidalgo',
  description:
    'Porfolio de Ángel Hidalgo Montiano: Ingeniería Eléctrica, Automatización y desarrollo de productos SaaS y apps con IA.',
  logo: '',
  accounts: false,
  verifyEmail: false,
  staffOnly: false,
  captcha: false,
  paidCallsPerVisitorPerMinute: 20,
  admins: [] as string[],
  nav: [
    { href: '/#proyectos', label: 'Proyectos' },
    { href: '/#sobre-mi', label: 'Sobre mí' },
    { href: '/#contacto', label: 'Contacto' },
  ] as { href: string; label: string }[],
  appNav: [] as { href: string; label: string }[],
  ownerEmail: 'rangelus32@gmail.com',
};

export function hasShell() {
  return true;
}

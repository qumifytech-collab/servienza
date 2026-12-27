/**
 * Spanish words for the parts of the site every page shares (menu, footer, advertising notice),
 * shown on Spanish pages: any address ending in /es. The pages those links open are still in
 * English. Proper names (Servienza, Jobber, Blog, WhatsApp) are left alone.
 */
import { usePathname } from 'next/navigation'

export type SiteLang = 'en' | 'es'

/** For client components only. */
export function useSiteLang(): SiteLang {
  const pathname = usePathname() ?? ''
  return pathname === '/es' || pathname.endsWith('/es') ? 'es' : 'en'
}

const ES: Record<string, string> = {
  // Menu
  'How it works': 'Cómo funciona',
  Features: 'Funciones',
  'Your trade': 'Tu sector',
  Pricing: 'Precios',
  'Setup & support': 'Configuración y soporte',
  'Log in': 'Iniciar sesión',
  'Start free': 'Empezar gratis',
  'Book a demo': 'Agendar una demostración',
  'Open menu': 'Abrir menú',
  'Close menu': 'Cerrar menú',
  Main: 'Principal',
  'Main mobile': 'Principal, móvil',
  // Footer
  'Software for people who do the work themselves.': 'Software para quienes hacen el trabajo con sus propias manos.',
  'Monday–Friday, 8am–6pm ET': 'De lunes a viernes, de 8 a. m. a 6 p. m., hora del este',
  Product: 'Producto',
  Questions: 'Preguntas frecuentes',
  Compare: 'Comparar',
  Company: 'Empresa',
  Contact: 'Contacto',
  'Help center': 'Centro de ayuda',
  Privacy: 'Privacidad',
  Terms: 'Términos y condiciones',
  'SMS policy': 'Política de mensajes de texto',
  'Delete account': 'Eliminar cuenta',
  'All rights reserved.': 'Todos los derechos reservados.',
  'Made in the USA': 'Hecho en EE. UU.',
  'We use cookies and pixels for advertising.': 'Usamos cookies y píxeles con fines publicitarios.',
  'Learn more': 'Más información',
  'Your privacy choices': 'Tus opciones de privacidad',
  // Trades, as listed in the footer
  'Pool service': 'Servicio de piscinas',
  Landscaping: 'Jardinería',
  'Pet grooming': 'Peluquería de mascotas',
  Handyman: 'Mantenimiento y reparaciones',
  HVAC: 'Climatización (HVAC)',
  Plumbing: 'Plomería',
  Cleaning: 'Limpieza',
  'Pest control': 'Control de plagas',
  Electrical: 'Electricidad',
  Painting: 'Pintura',
  'In-home beauty': 'Belleza a domicilio',
}

/** The Spanish for a shared label, or the label itself when there is none (or the page is English). */
export function siteText(lang: SiteLang, text: string): string {
  return lang === 'es' ? ES[text] ?? text : text
}

/** Opening line of a WhatsApp message started from the site. */
export function whatsappGreeting(lang: SiteLang): string {
  return lang === 'es' ? 'Hola, Servienza — ' : 'Hi Servienza — '
}

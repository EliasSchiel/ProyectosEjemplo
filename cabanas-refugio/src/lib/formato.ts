import { sitio } from '../data/sitio';

export const dinero = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
});

/** Link de WhatsApp con el mensaje ya escrito. */
export const linkWhatsApp = (texto: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto)}`;

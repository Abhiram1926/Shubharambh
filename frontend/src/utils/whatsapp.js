import { siteConfig } from '@/data/siteConfig';

export const isWhatsAppConfigured = () => Boolean(siteConfig.contact.whatsappNumber);

/**
 * Builds a wa.me link with a pre-filled message.
 * Returns null when no WhatsApp number is configured (VITE_WHATSAPP_NUMBER).
 */
export function buildWhatsAppLink(message = `Hello ${siteConfig.name}, I would like to enquire about an event.`) {
  if (!isWhatsAppConfigured()) return null;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

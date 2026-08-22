import { siteConfig } from "@config/site";

export function createWhatsAppUrl(message: string) {
  const phone = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function createProductQuoteUrl(productName: string) {
  return createWhatsAppUrl(`Hola, me interesa cotizar ${productName}.`);
}

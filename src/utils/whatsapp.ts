/**
 * Pure WhatsApp & phone URL helpers.
 */

const DEFAULT_WHATSAPP_MESSAGE =
  "Hello CareQik Team, I would like to inquire about booking a hospital companion for a family member.";

/**
 * Builds a normalized `https://wa.me/...` deep link with URL-encoded prefilled copy.
 */
export function buildWhatsAppUrl(
  rawNumber: string,
  customMessage?: string
): string {
  const digits = rawNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(customMessage || DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${digits}?text=${encoded}`;
}

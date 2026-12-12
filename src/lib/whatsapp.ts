import { site } from "../config";

/** Builds a wa.me link. With no number configured it opens WhatsApp's contact picker with the text prefilled. */
export function waLink(text: string = site.whatsappGreeting) {
  const num = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

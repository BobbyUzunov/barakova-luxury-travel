import type { Locale } from "./content";

export const siteUrl = "https://barakovaluxurytravel.com";
export const siteName = "Barakova Luxury Travel";
export const siteContentUpdated = new Date("2026-09-11T00:00:00.000Z");
export const contactEmail = "info@barakovaluxurytravel.com";
export const contactEmailHref = `mailto:${contactEmail}`;
export const resendFromEmailDefault = `Barakova Luxury Travel <${contactEmail}>`;
export const contactPhone = "+359883770909";
export const contactPhoneDisplay = "0883 770 909";
export const contactPhoneHref = `tel:${contactPhone}`;
export const viberHref = `viber://chat?number=${encodeURIComponent(contactPhone)}`;

const whatsappGreeting: Record<Locale, string> = {
  bg: "Здравейте, интересувам се от пътуване.",
  en: "Hello, I'm interested in planning a trip.",
};

export function getWhatsappHref(locale: Locale) {
  return `https://wa.me/${contactPhone.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappGreeting[locale])}`;
}

export function getMessengerAriaLabel(app: "Viber" | "WhatsApp", locale: Locale) {
  return locale === "bg"
    ? `Пишете ни във ${app} на ${contactPhoneDisplay}`
    : `Message us on ${app} at ${contactPhoneDisplay}`;
}

export function getEmailAriaLabel(locale: Locale) {
  return locale === "bg"
    ? `Изпратете имейл на ${contactEmail}`
    : `Send an email to ${contactEmail}`;
}

export function getCallAriaLabel(locale: Locale) {
  return locale === "bg"
    ? `Обадете се на ${contactPhoneDisplay}`
    : `Call ${contactPhoneDisplay}`;
}

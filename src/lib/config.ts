/** Replace bracketed values only with verified business details. */
export const config = {
  brand: "APEX WEB",
  tagline: "Thoughtfully designed. Purposefully built.",
  email: "[YOUR EMAIL]",
  whatsapp: "[COUNTRY CODE + WHATSAPP NUMBER]",
  siteUrl: "[YOUR PUBLIC WEBSITE URL]",
  socials: { instagram: "[INSTAGRAM URL — OPTIONAL]", linkedin: "[LINKEDIN URL — OPTIONAL]" },
  year: 2026,
  enquiry: "Hi APEX WEB, I’d like to discuss a website for my business.",
};
export const isConfigured = (value: string) => Boolean(value.trim()) && !value.includes("[");
export function emailLink(message: string, email = config.email) {
  return isConfigured(email)
    ? `mailto:${email}?subject=${encodeURIComponent("Website enquiry — APEX WEB")}&body=${encodeURIComponent(message)}`
    : null;
}
export function whatsappLink(message: string, number = config.whatsapp) {
  return isConfigured(number) && /^\d{7,15}$/.test(number.replace(/[\s+()-]/g, ""))
    ? `https://wa.me/${number.replace(/[\s+()-]/g, "")}?text=${encodeURIComponent(message)}`
    : null;
}
export type Enquiry = {
  name: string;
  business: string;
  email: string;
  phone: string;
  type: string;
  description: string;
  budget: string;
  timeline: string;
  website: string;
};
export function validateEnquiry(value: Enquiry) {
  const errors: Record<string, string> = {};
  if (!value.name.trim()) errors["name"] = "Please enter your name.";
  if (!value.email.trim() && !value.phone.trim())
    errors["email"] = "Enter an email address or WhatsApp number.";
  if (value.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email))
    errors["email"] = "Enter a valid email address.";
  if (value.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(value.phone))
    errors["phone"] = "Enter a valid WhatsApp number, including country code.";
  return errors;
}
export function enquiryMessage(value: Enquiry) {
  return `${config.enquiry}\n\nName: ${value.name.trim()}\nBusiness: ${value.business.trim() || "Not specified"}\nEmail: ${value.email.trim() || "Not specified"}\nWhatsApp: ${value.phone.trim() || "Not specified"}\nProject type: ${value.type}\nDescription: ${value.description.trim() || "Let’s discuss"}\nBudget: ${value.budget || "To discuss"}\nTimeline: ${value.timeline || "To discuss"}`;
}
export function pageHead(title: string, description: string, path: string) {
  const url = isConfigured(config.siteUrl) ? `${config.siteUrl.replace(/\/$/, "")}${path}` : path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

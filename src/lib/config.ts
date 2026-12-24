/** Replace bracketed values only with verified business details. */
export const config = {
  brand: "APEX SCALE",
  tagline: "Thoughtfully designed. Purposefully built.",
  siteUrl: "[YOUR PUBLIC WEBSITE URL]",
  socials: { instagram: "[INSTAGRAM URL — OPTIONAL]", linkedin: "[LINKEDIN URL — OPTIONAL]" },
  year: 2026,
  forms: {
    enquiry: "https://formspree.io/f/xaejlakd",
    reviews: "https://formspree.io/f/xrpkorwg",
  },
};
export const isConfigured = (value: string) => Boolean(value.trim()) && !value.includes("[");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export type Enquiry = {
  name: string;
  business: string;
  email: string;
  type: string;
  description: string;
  budget: string;
  timeline: string;
};
export function validateEnquiry(value: Enquiry) {
  const errors: Record<string, string> = {};
  if (!value.name.trim()) errors["name"] = "Please enter your name.";
  if (!value.email.trim()) errors["email"] = "Please enter your email address.";
  else if (!emailPattern.test(value.email)) errors["email"] = "Enter a valid email address.";
  return errors;
}
export type ReviewSubmission = {
  name: string;
  business: string;
  email: string;
  project: string;
  rating?: string;
  feedback: string;
  permission: boolean;
};
export function validateReview(value: ReviewSubmission) {
  const errors: Record<string, string> = {};
  if (!value.name.trim()) errors["name"] = "Please enter your name.";
  if (!value.email.trim()) errors["email"] = "Please enter your email address.";
  else if (!emailPattern.test(value.email)) errors["email"] = "Enter a valid email address.";
  if (!value.feedback.trim()) errors["feedback"] = "Please share your feedback.";
  return errors;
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

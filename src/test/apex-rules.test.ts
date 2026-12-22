import { describe, expect, it } from "vitest";
import {
  isConfigured,
  emailLink,
  whatsappLink,
  validateEnquiry,
  enquiryMessage,
  type Enquiry,
} from "@/lib/config";
import { projects, reviews, filterItems } from "@/lib/data";
const valid: Enquiry = {
  name: "Visitor",
  business: "A local business",
  email: "visitor@example.com",
  phone: "",
  type: "Business site",
  description: "A new website",
  budget: "",
  timeline: "Flexible",
  website: "",
};
describe("APEX WEB honesty and enquiries", () => {
  it("never presents concept seed projects as paid commissions", () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
    expect(projects.every((project) => project.status === "Concept")).toBe(true);
  });
  it("does not seed fabricated reviews", () => expect(reviews).toEqual([]));
  it("requires a name", () =>
    expect(validateEnquiry({ ...valid, name: " " })["name"]).toBeDefined());
  it("requires at least one contact method", () =>
    expect(validateEnquiry({ ...valid, email: "" })["email"]).toBeDefined());
  it("accepts WhatsApp without an email", () =>
    expect(validateEnquiry({ ...valid, email: "", phone: "+91 9876543210" })).toEqual({}));
  it("rejects an invalid provided email", () =>
    expect(validateEnquiry({ ...valid, email: "not-an-email" })["email"]).toBeDefined());
  it("does not create links from unconfigured contacts", () => {
    expect(emailLink("Hello", "[EMAIL]")).toBeNull();
    expect(whatsappLink("Hello", "[WHATSAPP]")).toBeNull();
  });
  it("encodes contextual WhatsApp drafts", () =>
    expect(whatsappLink("Hi, The Table & my café", "+91 9876543210")).toBe(
      "https://wa.me/919876543210?text=Hi%2C%20The%20Table%20%26%20my%20caf%C3%A9",
    ));
  it("encodes email drafts", () =>
    expect(emailLink("Name: Visitor\nProject: Business site", "owner@example.com")).toContain(
      "body=Name%3A%20Visitor%0AProject%3A%20Business%20site",
    ));
  it("includes user-supplied enquiry details", () => {
    const message = enquiryMessage(valid);
    expect(message).toContain("Name: Visitor");
    expect(message).toContain("Project type: Business site");
    expect(message).toContain("Description: A new website");
    expect(message).toContain("Timeline: Flexible");
  });
  it("combines category and case-insensitive search", () => {
    const items = filterItems(projects, "Restaurant", "LOCAL", (p) => p.title);
    expect(items.map((p) => p.id)).toEqual(["restaurant"]);
  });
  it("has an honest zero-result state", () =>
    expect(filterItems(projects, "All", "no-such-project", (p) => p.title)).toEqual([]));
  it("keeps unknown public domain clearly marked", () =>
    expect(isConfigured("[YOUR PUBLIC WEBSITE URL]")).toBe(false));
});

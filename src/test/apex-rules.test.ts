import { afterEach, describe, expect, it, vi } from "vitest";
import {
  config,
  isConfigured,
  validateEnquiry,
  validateReview,
  type Enquiry,
  type ReviewSubmission,
} from "@/lib/config";
import { submitFormspree } from "@/lib/formspree";
import { projects, reviews, filterItems } from "@/lib/data";
const valid: Enquiry = {
  name: "Visitor",
  business: "A local business",
  email: "visitor@example.com",
  type: "Business site",
  description: "A new website",
  budget: "",
  timeline: "Flexible",
};
const validReview: ReviewSubmission = {
  name: "Client",
  business: "A real business",
  email: "client@example.com",
  project: "Business website",
  feedback: "A genuine experience",
  permission: false,
};
afterEach(() => vi.unstubAllGlobals());
describe("APEX SCALE honesty and form rules", () => {
  it("uses the approved brand name", () => expect(config.brand).toBe("APEX SCALE"));
  it("never presents concept seed projects as paid commissions", () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
    expect(projects.every((project) => project.status === "Concept")).toBe(true);
  });
  it("does not seed fabricated reviews", () => expect(reviews).toEqual([]));
  it("requires an enquiry name", () =>
    expect(validateEnquiry({ ...valid, name: " " })["name"]).toBeDefined());
  it("requires an enquiry email now that phone enquiries are removed", () =>
    expect(validateEnquiry({ ...valid, email: "" })["email"]).toBeDefined());
  it("rejects an invalid provided email", () =>
    expect(validateEnquiry({ ...valid, email: "not-an-email" })["email"]).toBeDefined());
  it("accepts a valid enquiry", () => expect(validateEnquiry(valid)).toEqual({}));
  it("requires genuine review content and a contact email", () => {
    expect(validateReview({ ...validReview, feedback: " " })["feedback"]).toBeDefined();
    expect(validateReview({ ...validReview, email: "" })["email"]).toBeDefined();
  });
  it("accepts a valid review submission without publishing permission", () =>
    expect(validateReview(validReview)).toEqual({}));
  it("uses the supplied Formspree destinations", () => {
    expect(config.forms.enquiry).toBe("https://formspree.io/f/xaejlakd");
    expect(config.forms.reviews).toBe("https://formspree.io/f/xrpkorwg");
  });
  it("posts form data to Formspree with a JSON accept header", async () => {
    const request = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", request);
    const data = new FormData();
    data.set("name", "Visitor");
    await submitFormspree(config.forms.enquiry, data);
    expect(request).toHaveBeenCalledWith(
      config.forms.enquiry,
      expect.objectContaining({
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      }),
    );
  });
  it("surfaces a rejected Formspree submission", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await expect(submitFormspree(config.forms.reviews, new FormData())).rejects.toThrow(
      "couldn’t accept",
    );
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

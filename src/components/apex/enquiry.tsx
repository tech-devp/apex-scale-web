import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Send, Check } from "lucide-react";
import { config, validateEnquiry, type Enquiry } from "@/lib/config";
import { submitFormspree } from "@/lib/formspree";
import { SectionHeading } from "./shared";
const initial: Enquiry = {
  name: "",
  business: "",
  email: "",
  type: "Business site",
  description: "",
  budget: "",
  timeline: "",
};
type FormStatus = "idle" | "submitting" | "success" | "error";
export function EnquirySection() {
  const [value, setValue] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const summary = useRef<HTMLDivElement>(null);
  const field = (key: keyof Enquiry) => ({
    name: key,
    value: value[key],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setValue((prev) => ({ ...prev, [key]: e.target.value }));
      setStatus("idle");
    },
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `error-${key}` : undefined,
  });
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return;
    const next = validateEnquiry(value);
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("idle");
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setStatus("submitting");
    data.set("_subject", `New project enquiry from ${value.name.trim()}`);
    try {
      await submitFormspree(config.forms.enquiry, data);
      setValue(initial);
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };
  return (
    <section id="contact" className="contact-section section">
      <div className="container contact-grid">
        <div>
          <SectionHeading
            eyebrow="LET’S BUILD YOUR NEXT CHAPTER"
            title="Good things start with a conversation."
            text="Tell us about your project. We reply as soon as we can. No obligation, no complicated brief needed."
          />
          <div className="contact-option">
            <Send />
            <div>
              <h3>Send your project brief directly.</h3>
              <p>No phone number or WhatsApp needed.</p>
            </div>
          </div>
          <p className="privacy-line">
            <Check size={15} />
            Your ideas stay yours. This website does not store your submission.
          </p>
        </div>
        <form
          className="enquiry-form"
          action={config.forms.enquiry}
          method="POST"
          onSubmit={submit}
          noValidate
          aria-busy={status === "submitting"}
        >
          <h3>A little about your project</h3>
          <p>Share what you have in mind. We’ll take it from there.</p>
          {Object.keys(errors).length > 0 && (
            <div role="alert" tabIndex={-1} ref={summary} className="error-summary">
              <strong>Please check the following:</strong>
              {Object.values(errors).map((error) => (
                <p key={error}>{error}</p>
              ))}
            </div>
          )}
          <div className="form-grid">
            {(
              [
                ["name", "Your name *"],
                ["business", "Business name"],
                ["email", "Email address *"],
              ] as const
            ).map(([key, label]) => (
              <div className="field" key={key}>
                <label htmlFor={key}>{label}</label>
                <input
                  id={key}
                  type={key === "email" ? "email" : "text"}
                  autoComplete={
                    key === "name" ? "name" : key === "email" ? "email" : "organization"
                  }
                  {...field(key)}
                  required={key === "name" || key === "email"}
                />
                {errors[key] && (
                  <span id={`error-${key}`} className="field-error">
                    {errors[key]}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="field">
            <label htmlFor="type">Project type</label>
            <select id="type" {...field("type")}>
              {[
                "Business site",
                "Landing page",
                "Portfolio",
                "E-commerce",
                "Redesign",
                "Other",
              ].map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="description">What would you like to create?</label>
            <textarea
              id="description"
              rows={3}
              placeholder="A little about your business and what you need…"
              {...field("description")}
            />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="budget">Budget (optional)</label>
              <select id="budget" {...field("budget")}>
                <option value="">Let’s discuss</option>
                <option>Budget not decided</option>
                <option>I have a budget to share</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="timeline">Timeline (optional)</label>
              <select id="timeline" {...field("timeline")}>
                <option value="">Let’s discuss</option>
                <option>As soon as possible</option>
                <option>Within a month</option>
                <option>Flexible</option>
              </select>
            </div>
          </div>
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="enquiry-gotcha">Leave this field empty</label>
            <input id="enquiry-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>
          <button
            className="button button-primary"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending enquiry…" : "Send project enquiry"}
            <ArrowRight size={17} />
          </button>
          {status === "success" && (
            <p className="form-status success" role="status">
              Thank you — your project enquiry has been submitted.
            </p>
          )}
          {status === "error" && (
            <p className="form-status error" role="alert">
              We couldn’t send your enquiry. Please try again.
            </p>
          )}
          <small className="form-note">Your submission goes to APEX SCALE through Formspree.</small>
        </form>
      </div>
    </section>
  );
}

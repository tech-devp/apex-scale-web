import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Mail, MessageCircle, Check } from "lucide-react";
import { config, enquiryMessage, validateEnquiry, type Enquiry } from "@/lib/config";
import { ContactActions, SectionHeading } from "./shared";
const initial: Enquiry = {
  name: "",
  business: "",
  email: "",
  phone: "",
  type: "Business site",
  description: "",
  budget: "",
  timeline: "",
  website: "",
};
export function EnquirySection() {
  const [value, setValue] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const summary = useRef<HTMLDivElement>(null);
  const field = (key: keyof Enquiry) => ({
    value: value[key],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setValue((prev) => ({ ...prev, [key]: e.target.value }));
      setDraft("");
      setCopied(false);
    },
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `error-${key}` : undefined,
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (value.website) return;
    const next = validateEnquiry(value);
    setErrors(next);
    if (Object.keys(next).length) {
      setDraft("");
      requestAnimationFrame(() => summary.current?.focus());
    } else setDraft(enquiryMessage(value));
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
            <MessageCircle />
            <div>
              <h3>Prefer a quick conversation?</h3>
              <p>WhatsApp: {config.whatsapp}</p>
            </div>
          </div>
          <div className="contact-option">
            <Mail />
            <div>
              <h3>Put your ideas in an email.</h3>
              <p>{config.email}</p>
            </div>
          </div>
          <ContactActions />
          <p className="privacy-line">
            <Check size={15} />
            Your ideas stay yours. No tracking. No stored submissions.
          </p>
        </div>
        <form className="enquiry-form" onSubmit={submit} noValidate>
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
                ["email", "Email address"],
                ["phone", "WhatsApp number"],
              ] as const
            ).map(([key, label]) => (
              <div className="field" key={key}>
                <label htmlFor={key}>{label}</label>
                <input
                  id={key}
                  type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
                  autoComplete={
                    key === "name"
                      ? "name"
                      : key === "email"
                        ? "email"
                        : key === "phone"
                          ? "tel"
                          : "organization"
                  }
                  {...field(key)}
                  required={key === "name"}
                />
                {errors[key] && (
                  <span id={`error-${key}`} className="field-error">
                    {errors[key]}
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="field-hint">Please provide at least an email address or WhatsApp number.</p>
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
            <label htmlFor="website">Leave this field empty</label>
            <input id="website" tabIndex={-1} autoComplete="off" {...field("website")} />
          </div>
          <button className="button button-primary" type="submit">
            Prepare my enquiry
            <ArrowRight size={17} />
          </button>
          <small>Your details are not stored. You choose how to send your draft.</small>
          {draft && (
            <div className="draft-box" aria-live="polite">
              <h4>Your enquiry is ready</h4>
              <p>Review your message before opening WhatsApp or your email app.</p>
              <pre>{draft}</pre>
              <ContactActions message={draft} />
              <button
                className="text-link"
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(draft);
                    setCopied(true);
                    setCopyError("");
                  } catch {
                    setCopied(false);
                    setCopyError(
                      "Copy is unavailable in this browser. Select and copy the message above.",
                    );
                  }
                }}
              >
                {copied ? "Message copied" : "Copy message"}
              </button>
              {copyError && <p role="status">{copyError}</p>}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

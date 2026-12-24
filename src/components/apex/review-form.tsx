import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { config, validateReview, type ReviewSubmission } from "@/lib/config";
import { submitFormspree } from "@/lib/formspree";
const initial: ReviewSubmission = {
  name: "",
  business: "",
  email: "",
  project: "",
  feedback: "",
  permission: false,
};
type ReviewField = Exclude<keyof ReviewSubmission, "permission">;
type FormStatus = "idle" | "submitting" | "success" | "error";
export function ReviewForm() {
  const [value, setValue] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const field = (key: ReviewField) => ({
    name: key,
    value: value[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValue((prev) => ({ ...prev, [key]: e.target.value }));
      setStatus("idle");
    },
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `review-error-${key}` : undefined,
  });
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return;
    const next = validateReview(value);
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("idle");
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setStatus("submitting");
    data.set("_subject", `Client review from ${value.name.trim()}`);
    data.set(
      "permission",
      value.permission ? "Permission given to publish" : "Ask before publishing",
    );
    try {
      await submitFormspree(config.forms.reviews, data);
      setValue(initial);
      setErrors({});
      setStatus("success");
      setConfirmationOpen(true);
    } catch {
      setStatus("error");
    }
  };
  return (
    <form
      className="review-form"
      action={config.forms.reviews}
      method="POST"
      onSubmit={submit}
      noValidate
      aria-busy={status === "submitting"}
    >
      {Object.keys(errors).length > 0 && (
        <div role="alert" tabIndex={-1} ref={summary} className="error-summary">
          <strong>Please check the following:</strong>
          {Object.values(errors).map((error) => (
            <p key={error}>{error}</p>
          ))}
        </div>
      )}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="review-name">Your name *</label>
          <input id="review-name" autoComplete="name" required {...field("name")} />
          {errors["name"] && (
            <span id="review-error-name" className="field-error">
              {errors["name"]}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="review-business">Business name</label>
          <input id="review-business" autoComplete="organization" {...field("business")} />
        </div>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="review-email">Email address *</label>
          <input id="review-email" type="email" autoComplete="email" required {...field("email")} />
          {errors["email"] && (
            <span id="review-error-email" className="field-error">
              {errors["email"]}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="review-project">Project</label>
          <input id="review-project" {...field("project")} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="review-rating">Rating (optional)</label>
        <select
          id="review-rating"
          name="rating"
          value={value.rating ?? ""}
          onChange={(event) => {
            setValue((prev) => ({ ...prev, rating: event.target.value }));
            setStatus("idle");
          }}
        >
          <option value="">Choose a rating</option>
          <option value="5">5 / 5 — Excellent</option>
          <option value="4">4 / 5 — Very good</option>
          <option value="3">3 / 5 — Good</option>
          <option value="2">2 / 5 — Could be better</option>
          <option value="1">1 / 5 — Needs improvement</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="review-feedback">Your feedback *</label>
        <textarea
          id="review-feedback"
          rows={5}
          required
          placeholder="Tell us about your experience working with APEX SCALE…"
          {...field("feedback")}
        />
        {errors["feedback"] && (
          <span id="review-error-feedback" className="field-error">
            {errors["feedback"]}
          </span>
        )}
      </div>
      <div className="checkbox-field">
        <input
          id="review-permission"
          name="permission"
          type="checkbox"
          checked={value.permission}
          onChange={(event) => {
            setValue((prev) => ({ ...prev, permission: event.target.checked }));
            setStatus("idle");
          }}
        />
        <label htmlFor="review-permission">
          I give APEX SCALE permission to publish this feedback.
        </label>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="review-gotcha">Leave this field empty</label>
        <input id="review-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button button-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending review…" : "Send my review"}
        <ArrowRight size={17} />
      </button>
      {status === "success" && (
        <p className="form-status success" role="status">
          Thank you — your feedback has been submitted.
        </p>
      )}
      {status === "error" && (
        <p className="form-status error" role="alert">
          We couldn’t send your feedback. Please try again.
        </p>
      )}
      <small className="form-note">
        Submitting does not publish your review. We publish only genuine feedback with permission.
      </small>
      <Dialog open={confirmationOpen} onOpenChange={setConfirmationOpen}>
        <DialogContent className="apex-dialog confirmation-dialog">
          <span className="eyebrow">THANK YOU</span>
          <DialogTitle>Your review has been received.</DialogTitle>
          <DialogDescription>
            Thanks for sharing your review and rating with APEX SCALE. We’ll review your feedback and
            contact you if we need any follow-up before publishing.
          </DialogDescription>
          <button className="button button-primary" type="button" onClick={() => setConfirmationOpen(false)}>
            Close
            <ArrowRight size={17} />
          </button>
        </DialogContent>
      </Dialog>
    </form>
  );
}

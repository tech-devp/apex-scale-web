import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Check, MessageCircle, Mail } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { config, emailLink, whatsappLink } from "@/lib/config";
import type { Project, Template } from "@/lib/data";
import { Preview } from "./preview";
export function ProjectCTA({
  secondary = false,
  children = "Start a Project",
}: {
  secondary?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <Link
      to="/"
      hash="contact"
      className={`button ${secondary ? "button-secondary" : "button-primary"}`}
    >
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <span />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
export function ContactActions({ message = config.enquiry }: { message?: string }) {
  const wa = whatsappLink(message);
  const email = emailLink(message);
  return (
    <div className="contact-actions">
      <div className="button-row">
        {wa ? (
          <a className="button button-primary" href={wa} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} />
            Send via WhatsApp
            <ArrowUpRight size={16} />
          </a>
        ) : (
          <button className="button button-primary" disabled>
            <MessageCircle size={18} />
            WhatsApp not configured
          </button>
        )}
        {email ? (
          <a className="button button-secondary" href={email}>
            <Mail size={18} />
            Send via Email
            <ArrowUpRight size={16} />
          </a>
        ) : (
          <button className="button button-secondary" disabled>
            <Mail size={18} />
            Email not configured
          </button>
        )}
      </div>
      {(!wa || !email) && (
        <p className="setup-note">
          Contact details are awaiting the owner. Nothing is sent by this website.
        </p>
      )}
    </div>
  );
}
export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <article className="project-card">
        <button
          className="preview-trigger"
          aria-label={`View details of ${project.title}`}
          onClick={() => setOpen(true)}
        >
          <Preview theme={project.theme} />
          <span className="preview-open">
            <ArrowUpRight size={18} />
          </span>
        </button>
        <div className="project-card-body">
          <div className="card-meta">
            <span>{project.category}</span>
            <span className="badge">{project.status} project</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <div className="card-end">
            <span className="tech-tags">{project.tech.join(" / ")}</span>
            <button className="text-link" onClick={() => setOpen(true)}>
              View Details <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </article>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="apex-dialog">
          <span className="eyebrow">
            {project.status} project · {project.category}
          </span>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>{project.description}</DialogDescription>
          <Preview theme={project.theme} large />
          <h3>The goal</h3>
          <p>{project.goal}</p>
          <h3>Features & capabilities</h3>
          <ul className="feature-list">
            {project.features.map((feature) => (
              <li key={feature}>
                <Check size={16} />
                {feature}
              </li>
            ))}
          </ul>
          <div className="tech-tags">{project.tech.join(" · ")}</div>
          {project.liveUrl && (
            <a
              className="text-link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
              <ArrowUpRight size={16} />
            </a>
          )}
          <h3>Request something like this</h3>
          <ContactActions
            message={`Hi APEX WEB, I’m interested in a website like your ${project.title} concept.`}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
export function TemplateCard({ template }: { template: Template }) {
  const [mode, setMode] = useState<"preview" | "customise" | null>(null);
  return (
    <>
      <article className="project-card">
        <button
          className="preview-trigger"
          aria-label={`Preview ${template.name}`}
          onClick={() => setMode("preview")}
        >
          <Preview theme={template.theme} />
        </button>
        <div className="project-card-body">
          <div className="card-meta">
            <span>{template.category}</span>
            <span className="badge">Concept foundation</span>
          </div>
          <h3>{template.name}</h3>
          <p>Best for {template.bestFor}.</p>
          <ul className="feature-list">
            {template.features.map((feature) => (
              <li key={feature}>
                <Check size={14} />
                {feature}
              </li>
            ))}
          </ul>
          <small>Includes: {template.pages.join(", ")}</small>
          <div className="template-actions">
            <button className="text-link" onClick={() => setMode("preview")}>
              Preview <ArrowUpRight size={16} />
            </button>
            <button className="text-link" onClick={() => setMode("customise")}>
              Customise this template <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </article>
      <Dialog open={mode !== null} onOpenChange={(open) => !open && setMode(null)}>
        <DialogContent className="apex-dialog">
          <span className="eyebrow">{template.category} · Concept foundation</span>
          <DialogTitle>
            {mode === "customise" ? `Make ${template.name} yours` : template.name}
          </DialogTitle>
          <DialogDescription>
            A customisable design foundation, not a delivered client website. Request a quote for
            your requirements.
          </DialogDescription>
          <Preview theme={template.theme} large />
          <h3>What can be personalised</h3>
          <ul className="feature-list">
            {template.customisable.map((item) => (
              <li key={item}>
                <Check size={16} />
                {item}
              </li>
            ))}
          </ul>
          <ContactActions
            message={`Hi APEX WEB, I’d like to customise the ${template.name} template for my business. Please send me a quote.`}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
export function ClosingCTA() {
  return (
    <section className="closing-cta container">
      <div>
        <span className="eyebrow">YOUR NEXT CHAPTER</span>
        <h2>Let’s make something that matters.</h2>
        <p>A thoughtful website starts with a conversation. No obligation.</p>
      </div>
      <ProjectCTA />
    </section>
  );
}

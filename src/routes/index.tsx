import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Globe2,
  MousePointer2,
  PanelsTopLeft,
  RefreshCw,
  Code2,
  Smartphone,
  Search,
  Zap,
  Check,
  Braces,
  MoveUpRight,
} from "lucide-react";
import { pageHead } from "@/lib/config";
import { projects } from "@/lib/data";
import { Preview } from "@/components/apex/preview";
import { ProjectCTA, ProjectCard, SectionHeading } from "@/components/apex/shared";
import { EnquirySection } from "@/components/apex/enquiry";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "APEX WEB — Thoughtful Web Design & Development",
      "Purposeful websites for small and growing businesses. Explore APEX WEB’s concepts, website foundations and clear design process.",
      "/",
    ),
  component: Home,
});
function Home() {
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.15 },
    );
    content.current
      ?.querySelectorAll(".service-card,.capability,.process-grid article")
      .forEach((element) => {
        element.setAttribute("data-reveal", "");
        observer.observe(element);
      });
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={content}>
      <section className="hero">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              <span />
              WEB DESIGN & DEVELOPMENT
            </span>
            <h1>
              Your business.
              <br />
              At its <span>digital best.</span>
            </h1>
            <p>
              Thoughtfully designed websites that turn your ambition into a confident online
              presence. Built for small businesses with big ideas.
            </p>
            <div className="button-row">
              <ProjectCTA />
              <Link to="/catalogue" className="button button-secondary">
                View Our Work
                <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <Check size={13} />
                Responsive
              </span>
              <span>
                <Check size={13} />
                Fast by design
              </span>
              <span>
                <Check size={13} />
                SEO-ready
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-caption">
              <span className="status-dot" />
              IDEAS, BROUGHT TO LIFE<span>01 / CONCEPT</span>
            </div>
            <div className="browser-window">
              <div className="browser-toolbar">
                <span className="browser-dots">● ● ●</span>
                <span>apexweb / concept-preview</span>
                <ArrowUpRight size={12} />
              </div>
              <Preview theme="studio" large />
            </div>
            <div className="floating-label label-code">
              <span className="icon-box">
                <Code2 size={18} />
              </span>
              <div>
                <strong>Built with purpose.</strong>
                <small>Clean code. Thoughtful details.</small>
              </div>
            </div>
            <div className="floating-label label-responsive">
              <Smartphone size={18} />
              <span>Every screen. Every detail.</span>
              <Check size={15} />
            </div>
            <div className="visual-footnote">
              <span>DESIGN CONCEPT — NOT A CLIENT PROJECT</span>
              <span>↗</span>
            </div>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>GOOD DESIGN IS GOOD BUSINESS.</span>
          <a href="#services">
            A little more about what we do <ArrowRight size={15} />
          </a>
          <span className="scroll-indicator">
            SCROLL TO EXPLORE <span>↓</span>
          </span>
        </div>
      </section>
      <section id="services" className="section services-section">
        <div className="container">
          <div className="heading-row">
            <SectionHeading
              eyebrow="WHAT WE DO"
              title="Your vision. Our craft."
              text="From a first impression to a fresh start, we create websites that work for your business."
            />
            <span className="section-index">01 / SERVICES</span>
          </div>
          <div className="services-grid">
            {[
              {
                icon: Globe2,
                title: "Business Websites",
                text: "A professional home for your business.",
                detail: "Clear information, considered design and an easy path to get in touch.",
              },
              {
                icon: MousePointer2,
                title: "Landing Pages",
                text: "One page. One clear purpose.",
                detail: "Focused experiences that introduce your offer and guide the next step.",
              },
              {
                icon: PanelsTopLeft,
                title: "Portfolio & Personal Sites",
                text: "Let your work do the talking.",
                detail: "Distinctive spaces for creatives and professionals to show what they do.",
              },
              {
                icon: RefreshCw,
                title: "Redesign & Optimisation",
                text: "A fresh perspective on your website.",
                detail: "Rethink the experience, refine the details and make every screen count.",
              },
            ].map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-top">
                  <service.icon size={23} />
                  <span>0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <p className="service-detail">{service.detail}</p>
                <Link to="/" hash="contact" aria-label={`Enquire about ${service.title}`}>
                  <MoveUpRight size={19} />
                </Link>
              </article>
            ))}
          </div>
          <div className="service-note">
            <span>
              <Braces size={16} />
              Need ongoing care? Ask us about maintenance & updates.
            </span>
            <a href="#contact" className="text-link">
              Let’s talk
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
      <section className="section work-section">
        <div className="container">
          <div className="heading-row">
            <SectionHeading
              eyebrow="A GLIMPSE OF WHAT’S POSSIBLE"
              title="Ideas made tangible."
              text="A selection of original design concepts. Not client projects — just a look at our approach."
            />
            <Link className="text-link" to="/catalogue">
              Explore the catalogue
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="project-grid">
            {projects
              .filter((project) => project.featured)
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
          <div className="work-bottom">
            <span>Different businesses. The same attention to detail.</span>
            <ProjectCTA secondary />
          </div>
        </div>
      </section>
      <section className="section capabilities-section">
        <div className="container capabilities-grid">
          <SectionHeading
            eyebrow="BEAUTY, WITH A STRONG FOUNDATION"
            title="More than a good-looking website."
            text="The details you don’t always see make all the difference. Every build starts with the fundamentals."
          />
          <div className="capability-grid">
            {[
              {
                icon: Smartphone,
                title: "Every screen, considered",
                text: "Mobile-first layouts that feel natural on phones, tablets and desktops.",
              },
              {
                icon: Zap,
                title: "Performance with purpose",
                text: "Lean pages, optimised assets and fewer things between you and your visitors.",
              },
              {
                icon: Search,
                title: "Ready to be discovered",
                text: "Clear structure, useful page information and SEO fundamentals from the start.",
              },
              {
                icon: Code2,
                title: "Made to be maintained",
                text: "Clean HTML, CSS and JavaScript foundations, with hosting and updates in mind.",
              },
            ].map((item) => (
              <div className="capability" key={item.title}>
                <item.icon size={22} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <div className="heading-row">
            <SectionHeading
              eyebrow="NO GUESSWORK. JUST A CLEAR PATH."
              title="From first hello to launch."
            />
            <Link to="/" hash="about" className="text-link">
              Meet APEX WEB
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="process-grid">
            {[
              ["Discover", "We listen first. Your business, your audience, your goals."],
              ["Design", "We shape the structure and a visual direction that feels like you."],
              ["Build", "We bring it to life, with thoughtful details on every screen."],
              ["Launch & support", "We check, refine and launch — then discuss the care you need."],
            ].map(([title, text], index) => (
              <article key={title}>
                <span className="process-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="commitments">
            <span>
              <Check size={16} />
              Clear communication
            </span>
            <span>
              <Check size={16} />
              Mobile-first thinking
            </span>
            <span>
              <Check size={16} />
              Purposeful performance
            </span>
            <span>
              <Check size={16} />
              Easy updates
            </span>
          </div>
        </div>
      </section>
      <EnquirySection />
    </div>
  );
}

import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState, startTransition, type ReactNode } from "react";
import { ArrowUpRight, Menu, Check, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { config, isConfigured } from "@/lib/config";
import { ProjectCTA } from "./shared";
import wordmark from "@/assets/Apex_Scale_Editorial_Wordmark.png";
export function Brand({ textOnly = false }: { textOnly?: boolean }) {
  if (textOnly)
    return (
      <span className="brand brand-text" aria-hidden="true">
        <span className="brand-apex">APEX</span>
        <span className="brand-scale">SCALE</span>
      </span>
    );
  return (
    <span className="brand">
      <img className="brand-wordmark" src={wordmark} alt="APEX SCALE" />
    </span>
  );
}
const nav = [
  { to: "/", name: "Home" },
  { to: "/catalogue", name: "Catalogue" },
  { to: "/templates", name: "Templates" },
  { to: "/reviews", name: "Reviews" },
] as const;
export function SiteLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [about, setAbout] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, [location.pathname]);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 24);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (window.location.hash !== "#contact") return;
    const frame = requestAnimationFrame(() => {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    setMenu(false);
    startTransition(() => setAbout(location.hash === "about"));
  }, [location.pathname, location.hash]);
  useEffect(() => {
    const hash = () => startTransition(() => setAbout(window.location.hash === "#about"));
    window.addEventListener("hashchange", hash);
    hash();
    return () => window.removeEventListener("hashchange", hash);
  }, []);
  const changeAbout = (open: boolean) => {
    setMenu(false);
    setAbout(open);
    if (open)
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#about`,
      );
    else {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      trigger.current?.focus();
    }
  };
  const links = (
    <>
      <Link
        to="/"
        className={location.pathname === "/" ? "active" : ""}
        aria-current={location.pathname === "/" ? "page" : undefined}
      >
        Home
      </Link>
      <Link
        to="/catalogue"
        className={location.pathname === "/catalogue" ? "active" : ""}
        aria-current={location.pathname === "/catalogue" ? "page" : undefined}
      >
        Catalogue
      </Link>
      <Link
        to="/templates"
        className={location.pathname === "/templates" ? "active" : ""}
        aria-current={location.pathname === "/templates" ? "page" : undefined}
      >
        Templates
      </Link>
      <button ref={trigger} onClick={() => changeAbout(true)}>
        About Us
      </button>
      <Link
        to="/reviews"
        className={location.pathname === "/reviews" ? "active" : ""}
        aria-current={location.pathname === "/reviews" ? "page" : undefined}
      >
        Reviews
      </Link>
    </>
  );
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <Link to="/" aria-label="APEX SCALE home">
            <Brand textOnly />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links}
          </nav>
          <div className="header-actions">
            <Link to="/" hash="contact" className="button button-header">
              Start a Project
              <ArrowUpRight size={16} />
            </Link>
            {ready && (
              <button
                className="menu-button"
                aria-label="Open navigation"
                aria-expanded={menu}
                onClick={() => setMenu(true)}
              >
                <Menu />
              </button>
            )}
          </div>
        </div>
      </header>
      <Dialog open={menu} onOpenChange={setMenu}>
        <DialogContent className="mobile-menu">
          <DialogTitle>Explore APEX SCALE</DialogTitle>
          <DialogDescription>Thoughtful websites, purposeful design.</DialogDescription>
          <nav aria-label="Mobile navigation">{links}</nav>
          <ProjectCTA />
        </DialogContent>
      </Dialog>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Link to="/" aria-label="APEX SCALE home">
                <Brand />
              </Link>
              <p>
                Thoughtfully designed. Purposefully built.
                <br />
                Websites for your next chapter.
              </p>
            </div>
            <nav aria-label="Footer navigation">
              {nav.slice(0, 3).map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.name}
                </Link>
              ))}
              <button onClick={() => changeAbout(true)}>About Us</button>
              <Link to="/reviews">Reviews</Link>
            </nav>
            <div className="footer-contact">
              <span className="eyebrow">LET’S TALK</span>
              <span>Tell us about your next website.</span>
              <Link to="/" hash="contact" className="text-link">
                Start a Project
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {config.year} {config.brand}. All rights reserved.
            </span>
            <span>
              Designed with purpose. Built with care.<span className="tiny-apex">△</span>
            </span>
          </div>
        </div>
      </footer>
      <Dialog open={about} onOpenChange={changeAbout}>
        <DialogContent
          className="apex-dialog about-dialog"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
        >
          <span className="eyebrow">THE STUDIO BEHIND THE SCREEN</span>
          <DialogTitle>Small studio. Thoughtful ambition.</DialogTitle>
          <DialogDescription>
            APEX SCALE is a new web design and development studio helping small and growing
            businesses, professionals and startups build a clear, considered online presence.
          </DialogDescription>
          <div className="about-intro">
            <section>
              <h3>Our vision</h3>
              <p>A web where every business can show up with clarity and confidence.</p>
            </section>
            <section>
              <h3>Our mission</h3>
              <p>
                Turn business needs into purposeful, accessible websites that are easy to use and
                maintain.
              </p>
            </section>
          </div>
          <h3>What we stand for</h3>
          <div className="values-grid">
            {["Quality", "Reliability", "Clear communication", "Innovation", "Client success"].map(
              (value) => (
                <span key={value}>
                  <Check size={17} />
                  {value}
                </span>
              ),
            )}
          </div>
          <h3>A clear path from idea to online</h3>
          <ol className="about-process">
            {[
              ["Discovery", "Understand your business, audience and goals."],
              ["Planning & design", "Agree on the content, structure and visual direction."],
              ["Development", "Build a responsive website with care."],
              ["Review & refinement", "Test together and refine the details."],
              ["Launch", "Prepare your domain, hosting and final checks."],
              ["Ongoing support", "Discuss updates and maintenance that fit your needs."],
            ].map(([title, text], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            to="/"
            hash="contact"
            className="button button-primary"
            onClick={() => setAbout(false)}
          >
            Start a Project
            <ArrowRight size={17} />
          </Link>
        </DialogContent>
      </Dialog>
      <section hidden aria-label="About APEX SCALE">
        <h2>About APEX SCALE</h2>
        <p>
          APEX SCALE is a new web design and development studio for small and growing businesses,
          professionals and startups. Our vision is a web where every business can show up with
          clarity and confidence. Our mission is to turn business needs into purposeful, accessible
          websites that are easy to use and maintain.
        </p>
        <h3>Values</h3>
        <p>Quality, reliability, clear communication, innovation and client success.</p>
        <h3>Working process</h3>
        <p>
          Discovery, planning and design, development, review and refinement, launch, and ongoing
          support.
        </p>
      </section>
      <noscript>
        <nav aria-label="Plain navigation">
          <a href="/">Home</a> · <a href="/catalogue">Catalogue</a> ·{" "}
          <a href="/templates">Templates</a> · <a href="/reviews">Reviews</a>
        </nav>
        <p>Use the project and review forms to contact APEX SCALE. Interactive filters require JavaScript.</p>
      </noscript>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: config.brand,
              description:
                "A new web design and development studio for small and growing businesses.",
              ...(isConfigured(config.siteUrl) ? { url: config.siteUrl } : {}),
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: config.brand,
              ...(isConfigured(config.siteUrl) ? { url: config.siteUrl } : {}),
            },
          ]),
        }}
      />
    </>
  );
}

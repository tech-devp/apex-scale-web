import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal, ArrowRight } from "lucide-react";
import { z } from "zod";
import { pageHead } from "@/lib/config";
import { templates, templateCategories, filterItems } from "@/lib/data";
import { TemplateCard, ClosingCTA, ProjectCTA } from "@/components/apex/shared";
export const Route = createFileRoute("/templates")({
  validateSearch: z.object({ category: z.string().optional(), q: z.string().optional() }),
  head: () =>
    pageHead(
      "Templates — Customisable Website Foundations | APEX SCALE",
      "Explore APEX SCALE’s original website foundations for restaurants, creatives, local businesses and startups. Personalise a concept to suit your business.",
      "/templates",
    ),
  component: Templates,
});
function Templates() {
  const { category = "All", q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const categories = ["All", ...templateCategories];
  const selected = categories.includes(category) ? category : "All";
  const filtered = filterItems(
    templates,
    selected,
    q,
    (item) => `${item.name} ${item.category} ${item.bestFor}`,
  );
  return (
    <>
      <section className="page-intro container">
        <span className="eyebrow">
          <span />A HEAD START, NOT A SHORTCUT.
        </span>
        <h1>
          Templates<span className="heading-dot">.</span>
        </h1>
        <p>
          Thoughtful website foundations, made to be made yours. Choose a direction and we’ll tailor
          the design, content and details to your business.
        </p>
        <div className="honesty-note">
          <SlidersHorizontal size={16} />
          Original concept foundations · Customisable to your needs · Request a quote
        </div>
      </section>
      <section className="container library-section" aria-label="Template library">
        <div className="filter-toolbar template-toolbar">
          <div className="filter-pills" aria-label="Template categories">
            {categories.map((item) => (
              <button
                key={item}
                aria-pressed={selected === item}
                onClick={() =>
                  navigate({
                    search: (prev) => ({ ...prev, category: item === "All" ? undefined : item }),
                  })
                }
              >
                {item}
              </button>
            ))}
          </div>
          <label className="search-field">
            <Search size={17} />
            <input
              aria-label="Search templates"
              placeholder="Search templates…"
              value={q}
              onChange={(event) =>
                navigate({
                  search: (prev) => ({ ...prev, q: event.target.value || undefined }),
                  replace: true,
                })
              }
            />
          </label>
        </div>
        <p className="results" aria-live="polite">
          Showing {filtered.length} of {templates.length} templates
        </p>
        {filtered.length ? (
          <div className="project-grid">
            {filtered.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <SlidersHorizontal />
            <h2>
              {templates.length
                ? "No templates match your filter"
                : "New foundations are on the way"}
            </h2>
            <p>Let’s find a starting point for your business.</p>
            {templates.length ? (
              <button className="button button-secondary" onClick={() => navigate({ search: {} })}>
                Reset filters
                <ArrowRight size={16} />
              </button>
            ) : (
              <ProjectCTA />
            )}
          </div>
        )}
      </section>
      <section className="container template-process">
        <span className="eyebrow">HOW CUSTOMISATION WORKS</span>
        <div>
          {[
            "Choose your foundation",
            "Personalise the details",
            "Review together",
            "Launch your website",
          ].map((step, index) => (
            <span key={step}>
              <small>0{index + 1}</small>
              {step}
              {index < 3 && <ArrowRight size={17} />}
            </span>
          ))}
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}

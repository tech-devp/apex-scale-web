import { createFileRoute } from "@tanstack/react-router";
import { Search, ArrowRight, LayoutGrid } from "lucide-react";
import { z } from "zod";
import { pageHead } from "@/lib/config";
import { projects, filterItems } from "@/lib/data";
import { ProjectCard, ClosingCTA, ProjectCTA } from "@/components/apex/shared";
export const Route = createFileRoute("/catalogue")({
  validateSearch: z.object({ category: z.string().optional(), q: z.string().optional() }),
  head: () =>
    pageHead(
      "Catalogue — Website Concepts | APEX SCALE",
      "Explore original APEX SCALE website concepts for businesses, restaurants and creatives. Filter designs and discover the thinking behind them.",
      "/catalogue",
    ),
  component: Catalogue,
});
function Catalogue() {
  const { category = "All", q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const categories = ["All", ...new Set(projects.map((project) => project.category))];
  const selected = categories.includes(category) ? category : "All";
  const filtered = filterItems(
    projects,
    selected,
    q,
    (project) => `${project.title} ${project.summary} ${project.category}`,
  );
  return (
    <>
      <section className="page-intro container">
        <span className="eyebrow">
          <span />
          ORIGINAL IDEAS. THOUGHTFUL EXECUTION.
        </span>
        <h1>
          Catalogue<span className="heading-dot">.</span>
        </h1>
        <p>
          Different businesses. Distinct possibilities. Explore our approach to design through a
          collection of original website concepts.
        </p>
        <div className="honesty-note">
          <LayoutGrid size={16} />
          Every project below is a design concept, not a client commission.
        </div>
      </section>
      <section className="container library-section" aria-label="Project catalogue">
        <div className="filter-toolbar">
          <div className="filter-pills" aria-label="Project categories">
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
              aria-label="Search projects"
              placeholder="Search projects…"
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
          Showing {filtered.length} of {projects.length} projects
        </p>
        {filtered.length ? (
          <div className="project-grid">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <LayoutGrid />
            <h2>{projects.length ? "No projects match your filter" : "Portfolio in progress"}</h2>
            <p>
              {projects.length
                ? "Try another category or a different search."
                : "New projects are on the way."}
            </p>
            {projects.length ? (
              <button className="button button-secondary" onClick={() => navigate({ search: {} })}>
                Reset filters
                <ArrowRight size={17} />
              </button>
            ) : (
              <ProjectCTA />
            )}
          </div>
        )}
        <noscript>Enable JavaScript to filter projects and open their details.</noscript>
      </section>
      <ClosingCTA />
    </>
  );
}

import type { Project } from "@/lib/data";
/** Original CSS-rendered design concepts, not screenshots of real client websites. */
export function Preview({ theme, large = false }: { theme: Project["theme"]; large?: boolean }) {
  return (
    <div
      className={`site-preview preview-${theme}${large ? " preview-large" : ""}`}
      aria-label={`${theme} website concept preview`}
      role="img"
    >
      <div className="preview-nav">
        <b>
          {theme === "restaurant" ? "THE TABLE" : theme === "studio" ? "FORM & FIELD" : "NORTHLINE"}
        </b>
        <span>Our story &nbsp; Work &nbsp; Contact</span>
        <i>Let’s talk ↗</i>
      </div>
      <div className="preview-content">
        <div>
          <small>
            {theme === "restaurant"
              ? "GOOD FOOD. GOOD COMPANY."
              : theme === "studio"
                ? "INDEPENDENT CREATIVE STUDIO"
                : "A CLEARER WAY FORWARD"}
          </small>
          <h3>
            {theme === "restaurant" ? (
              <>
                A little local.
                <br />A lot to love.
              </>
            ) : theme === "studio" ? (
              <>
                Ideas into
                <br />
                <em>something real.</em>
              </>
            ) : (
              <>
                Built on trust.
                <br />
                Focused on you.
              </>
            )}
          </h3>
          <p>
            {theme === "restaurant"
              ? "Seasonal plates. Familiar faces. A place at our table."
              : theme === "studio"
                ? "Thoughtful design for a world worth creating."
                : "Thoughtful solutions for your next chapter."}
          </p>
          <span className="preview-button">
            {theme === "restaurant"
              ? "Explore the menu"
              : theme === "studio"
                ? "Discover our work"
                : "Explore our services"}{" "}
            ↗
          </span>
        </div>
        <div className="preview-art">
          <div className="art-shape" />
          <div className="art-shape second" />
          <div className="art-shape third" />
        </div>
      </div>
      <div className="preview-bottom">
        <span>
          {theme === "restaurant"
            ? "FRESH, SEASONAL & MADE WITH CARE"
            : "GOOD DESIGN STARTS WITH A CONVERSATION"}
        </span>
        <span>01 — 03</span>
      </div>
    </div>
  );
}

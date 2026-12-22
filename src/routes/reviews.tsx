import { createFileRoute, Link } from "@tanstack/react-router";
import { Quote, ArrowUpRight } from "lucide-react";
import { pageHead } from "@/lib/config";
import { reviews } from "@/lib/data";
import { ProjectCTA, ContactActions, ClosingCTA } from "@/components/apex/shared";
export const Route = createFileRoute("/reviews")({
  head: () =>
    pageHead(
      "Client Reviews — Genuine Feedback | APEX WEB",
      "APEX WEB publishes only genuine feedback from real clients. As a new web studio, our review collection will grow as projects are delivered.",
      "/reviews",
    ),
  component: Reviews,
});
function Reviews() {
  return (
    <>
      <section className="page-intro container">
        <span className="eyebrow">
          <span />
          REAL PEOPLE. REAL FEEDBACK.
        </span>
        <h1>
          Client Reviews<span className="heading-dot">.</span>
        </h1>
        <p>
          Trust is earned, not invented. We publish only genuine feedback from real clients, with
          their permission.
        </p>
      </section>
      <section className="container reviews-section" aria-label="Client feedback">
        {reviews.length ? (
          <div className="project-grid">
            {reviews.map((review) => (
              <article className="review-card" key={`${review.name}-${review.date}`}>
                <Quote />
                <blockquote>{review.quote}</blockquote>
                {review.photoAuthorized && review.photo && (
                  <img src={review.photo} alt={review.name} width="48" height="48" loading="lazy" />
                )}
                <h2>{review.name}</h2>
                <p>{review.business}</p>
                {review.rating !== undefined && <p>Rating: {review.rating} / 5</p>}
                <time dateTime={review.date}>{review.date}</time>
              </article>
            ))}
          </div>
        ) : (
          <div className="reviews-empty">
            <div className="quote-motif" aria-hidden="true">
              <Quote size={58} />
            </div>
            <span className="eyebrow">EVERY GOOD STORY HAS A BEGINNING</span>
            <h2>
              Our first reviews
              <br />
              are on the way.
            </h2>
            <p>
              APEX WEB is a new studio. We only publish genuine feedback from real clients, so this
              page will grow as projects are delivered.
            </p>
            <div className="button-row">
              <ProjectCTA />
              <Link to="/catalogue" className="button button-secondary">
                View Catalogue
                <ArrowUpRight size={17} />
              </Link>
            </div>
            <span className="reviews-note">
              No sample testimonials. No made-up stories. Just honest beginnings.
            </span>
          </div>
        )}
        <div className="feedback-block">
          <div>
            <span className="eyebrow">HAVE WE WORKED TOGETHER?</span>
            <h2>Share your experience.</h2>
            <p>
              If you’re a client, we’d love to hear your honest feedback. We’ll ask your permission
              before publishing it.
            </p>
          </div>
          <ContactActions message="Hi APEX WEB, I’d like to share feedback about our project.\n\nName:\nBusiness:\nProject:\nMy feedback:\nPermission to publish:" />
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}

import React from "react";

export default function ExperienceEducationSection({
  experiences = [],
  education = [],
}) {
  const renderTimelineColumn = ({ title, icon, items, emptyMessage }) => (
    <div className="col-12 col-lg-6">
      {/* Column Header with Gradient Underline */}
      <div className="d-inline-flex flex-column mb-4">
        <div className="d-flex align-items-center gap-2 text-white fw-bold fs-5 mb-2">
          <span className="text-info d-inline-flex">{icon}</span>
          <span>{title}</span>
        </div>
        <div className="timeline-col-underline" />
      </div>

      {items.length === 0 ? (
        <div className="timeline-card rounded-4 p-4 text-secondary small">
          {emptyMessage}
        </div>
      ) : (
        <div className="timeline-track position-relative ps-4">
          {items.map((item, idx) => {
            const isPurpleNode = idx % 2 === 1;
            const bullets = Array.isArray(item.highlights)
              ? item.highlights
              : [];
            const tags = Array.isArray(item.tags) ? item.tags : [];

            return (
              <div
                key={item.id || `${item.title}-${idx}`}
                className="position-relative mb-4 last-mb-0"
              >
                {/* Glowing Node Dot */}
                <span
                  className={`timeline-node ${
                    isPurpleNode
                      ? "timeline-node-purple"
                      : "timeline-node-cyan"
                  }`}
                  aria-hidden="true"
                />

                {/* Milestone Card */}
                <div className="timeline-card rounded-4 p-4">
                  {item.period && (
                    <span className="badge rounded-pill timeline-date-pill font-monospace mb-3">
                      {item.period}
                    </span>
                  )}

                  <h3 className="h5 fw-bold text-white mb-1">{item.title}</h3>

                  {item.organization && (
                    <div className="text-info fw-medium small mb-3">
                      {item.organization}
                    </div>
                  )}

                  {bullets.length > 0 && (
                    <ul className="timeline-bullets text-light text-opacity-75 small ps-3 mb-3">
                      {bullets.map((point, bIdx) => (
                        <li key={bIdx} className="mb-1">
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}

                  {tags.length > 0 && (
                    <div className="d-flex flex-wrap gap-2 pt-1">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="badge rounded-pill timeline-tag-pill font-monospace"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <section className="container my-5 py-4">
      {/* Centered Section Header */}
      <div className="text-center mb-5">
        <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
          JOURNEY &amp; BACKGROUND
        </span>

        <h2 className="section-heading mb-2">
          Experience &amp;{" "}
          <span className="text-gradient-accent">Education</span>
        </h2>

        <p className="page-subtitle mx-auto mb-0" style={{ maxWidth: "600px" }}>
          My professional milestone timeline and academic foundation.
        </p>
      </div>

      {/* Two-Column Split Timeline */}
      <div className="row g-5">
        {renderTimelineColumn({
          title: "Professional Experience",
          icon: (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
          ),
          items: experiences,
          emptyMessage: "No experience entries yet. Add them in Admin.",
        })}

        {renderTimelineColumn({
          title: "Education & Credentials",
          icon: (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 10L12 5 2 10l10 5 10-5z" />
              <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
            </svg>
          ),
          items: education,
          emptyMessage: "No education entries yet. Add them in Admin.",
        })}
      </div>
    </section>
  );
}
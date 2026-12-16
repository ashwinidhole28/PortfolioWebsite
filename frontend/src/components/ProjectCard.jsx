import React, { useEffect, useState } from "react";

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
];

export default function ProjectCard({ project, index = 0, onSelect }) {
  const techList = Array.isArray(project.techStack) ? project.techStack : [];
  const cardNumber = String(index + 1).padStart(2, "0");
  const fallbackCover = FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
  const resolvedCover = project.imageUrl || fallbackCover;

  const [imgSrc, setImgSrc] = useState(resolvedCover);

  useEffect(() => {
    setImgSrc(project.imageUrl || fallbackCover);
  }, [project.imageUrl, fallbackCover]);

  return (
    <div className="surface-card-elevated project-showcase-card rounded-4 h-100 d-flex flex-column overflow-hidden">
      {/* Top Preview Image with Number Badge */}
      <div className="project-thumb-wrapper position-relative">
        <img
          src={imgSrc}
          alt={project.title}
          onError={() => setImgSrc(fallbackCover)}
          className="project-thumb-img w-100 h-100 object-fit-cover"
          loading="lazy"
        />
        <div className="project-thumb-overlay" />

        <span className="project-index-badge font-monospace fw-bold">
          {cardNumber}
        </span>

        <div className="position-absolute top-0 end-0 p-3 d-flex gap-2">
          <span className="timeline-tag-pill rounded-pill font-monospace">
            {project.category || "Project"}
          </span>
          {project.featured && (
            <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace">
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="d-flex flex-column flex-grow-1 p-4">
        <h3 className="h5 fw-bold text-white mb-2">{project.title}</h3>

        <p className="page-subtitle flex-grow-1 mb-3">{project.summary}</p>

        {techList.length > 0 && (
          <div className="d-flex flex-wrap gap-2 mb-3">
            {techList.map((tech) => (
              <span
                key={tech}
                className="resume-skill-pill rounded-pill font-monospace px-2 py-1"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-3 mt-auto border-top border-secondary border-opacity-25">
          <button
            type="button"
            onClick={() => onSelect?.(project)}
            className="btn-about-secondary"
          >
            View Details
          </button>

          <div className="d-flex flex-wrap gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-about-secondary"
              >
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-about-primary"
              >
                Live ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
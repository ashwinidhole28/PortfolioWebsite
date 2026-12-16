import React, { useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const techList = Array.isArray(project.techStack) ? project.techStack : [];

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projectModalTitle"
      style={{ backgroundColor: "rgba(7, 9, 19, 0.82)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="modal-content surface-card-elevated text-white rounded-4 overflow-hidden"
          style={{ borderColor: "rgba(56, 189, 248, 0.25)" }}
        >
          <div className="modal-header border-bottom border-secondary border-opacity-25 px-4 py-3">
            <div>
              <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-1 mb-2">
                {project.category || "PROJECT"}
              </span>
              <h5 id="projectModalTitle" className="modal-title fw-bold text-white mb-0">
                {project.title}
              </h5>
            </div>

            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Close"
              onClick={onClose}
            />
          </div>

          <div className="modal-body p-4">
            <p className="page-subtitle mb-0">{project.summary}</p>

            {techList.length > 0 && (
              <div className="mt-4">
                <div className="page-eyebrow mb-2">Tech Stack</div>
                <div className="d-flex flex-wrap gap-2">
                  {techList.map((tech) => (
                    <span
                      key={tech}
                      className="resume-skill-pill rounded-pill font-monospace px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer border-top border-secondary border-opacity-25 px-4 py-3 gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-about-secondary"
              >
                View Source Code
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-about-primary"
              >
                Open Live Demo ↗
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="btn-about-secondary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
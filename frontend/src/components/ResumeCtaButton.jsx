import React from "react";

export default function ResumeCtaButton({ onNavigate }) {
  return (
    <div className="resume-cta-block text-center">
      <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
        CURRICULUM VITAE
      </span>

      <h2 className="section-heading mb-2">
        My <span className="text-gradient-accent">Resume</span>
      </h2>

      <p className="page-subtitle mx-auto mb-4" style={{ maxWidth: "560px" }}>
        View or download my complete resume detailing my frontend and full-stack
        engineering experience, projects, and technical education.
      </p>

      <div className="d-flex flex-wrap justify-content-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate("resume")}
          className="btn-about-primary"
        >
          View Resume →
        </button>
      </div>
    </div>
  );
}
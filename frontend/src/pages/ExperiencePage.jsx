import React from "react";
import ExperienceEducationSection from "../components/ExperienceEducationSection";

export default function ExperiencePage({
  experiences,
  education,
  onNavigate,
}) {
  return (
    <div className="py-3 pb-5">
      <div className="container pt-3">
        <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
          CAREER &amp; ACADEMICS
        </span>
        <h1 className="section-heading mb-0">
          Experience &amp; <span className="text-gradient-accent">Education</span>
        </h1>
      </div>

      <ExperienceEducationSection
        experiences={experiences}
        education={education}
      />

      {onNavigate && (
        <div className="container text-center mt-3">
          <div className="d-inline-flex flex-wrap justify-content-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="btn-about-primary"
            >
              See Related Projects →
            </button>
           
          </div>
        </div>
      )}
    </div>
  );
}

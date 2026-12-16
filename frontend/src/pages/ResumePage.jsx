import React, { useState } from "react";

const RAW_API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const API_BASE = RAW_API_URL.endsWith("/api")
  ? RAW_API_URL
  : `${RAW_API_URL}/api`;

export default function ResumePage({
  profile,
  skills = [],
  experiences = [],
  education = [],
  projects = [],
  onNavigate,
}) {
  const [activeTab, setActiveTab] = useState("ui"); // "ui" (left) | "uploaded" (right)

  const handlePrintResume = () => {
    window.print();
  };

  const fullName = profile?.name || "Ashwini Dipak Dhole";
  const role = profile?.role || "FRONTEND & FULL-STACK DEVELOPER";
  const tagline =
    profile?.tagline ||
    "Frontend and full-stack developer building responsive React web applications, REST APIs, and database-driven solutions.";
  const email = profile?.email || "ashwini@example.com";
  const githubUrl = profile?.githubUrl || "https://github.com/ashwinidhole28";
  const locationText = profile?.location || "Maharashtra, India";

  const hasUploadedResume = Boolean(profile?.resumeFileName);
  const resumeStreamUrl = `${API_BASE}/profile/resume`;
  const resumeDownloadUrl = `${API_BASE}/profile/resume?download=1`;
  const isPdf =
    (profile?.resumeMimeType || "").toLowerCase().includes("pdf") ||
    (profile?.resumeFileName || "").toLowerCase().endsWith(".pdf");

  return (
    <div className="container py-5 resume-page-container">
      {/* Top Action Bar + Left/Right Toggle (Hidden when printing) */}
      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4 no-print">
        <div>
          <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
            CURRICULUM VITAE
          </span>
          <h1 className="section-heading mb-2">
            My <span className="text-gradient-accent">Resume</span>
          </h1>
          <p className="page-subtitle mb-0" style={{ maxWidth: "580px" }}>
            Synced dynamically with your portfolio profile, skills, experience,
            education, and projects—or switch to your uploaded resume file.
          </p>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          {/* Left = UI Resume | Right = Uploaded Resume */}
          <div
            className="btn-group rounded-pill p-1 border border-secondary border-opacity-50 bg-black"
            role="group"
            aria-label="Resume view toggle"
          >
            <button
              type="button"
              onClick={() => setActiveTab("ui")}
              className={`btn btn-sm rounded-pill px-3 ${
                activeTab === "ui"
                  ? "btn-about-primary"
                  : "text-light border-0 bg-transparent"
              }`}
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("uploaded")}
              className={`btn btn-sm rounded-pill px-3 ${
                activeTab === "uploaded"
                  ? "btn-about-primary"
                  : "text-light border-0 bg-transparent"
              }`}
            >
              Uploaded Resume
            </button>
          </div>

          {activeTab === "ui" ? (
            <button
              type="button"
              onClick={handlePrintResume}
              className="btn-about-primary"
            >
              Print / Save as PDF
            </button>
          ) : (
            hasUploadedResume && (
              <a
                href={resumeDownloadUrl}
                download={profile.resumeFileName}
                className="btn-about-primary"
              >
                Download ({profile.resumeFileName})
              </a>
            )
          )}

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate("admin")}
              className="btn-about-secondary"
            >
              Edit in Admin
            </button>
          )}
        </div>
      </div>

      {/* LEFT TOGGLE: Original UI Resume Sheet */}
      {activeTab === "ui" && (
        <article className="resume-sheet rounded-4 p-4 p-md-5">
          {/* Header / Contact Banner */}
          <header className="resume-header pb-4 mb-4 border-bottom border-secondary border-opacity-25">
            <div className="row g-3 align-items-center">
              <div className="col-12 col-lg-8">
                <h2 className="display-6 fw-bold text-white mb-1">{fullName}</h2>
                <div className="text-info font-monospace fw-semibold small text-uppercase mb-2">
                  {role}
                </div>
                <p className="page-subtitle small mb-0">{tagline}</p>
              </div>

              <div className="col-12 col-lg-4 text-lg-end small">
                <div className="text-light mb-1">
                  <span className="text-secondary me-1">Email:</span>
                  <a
                    href={`mailto:${email}`}
                    className="text-info text-decoration-none"
                  >
                    {email}
                  </a>
                </div>
                <div className="text-light mb-1">
                  <span className="text-secondary me-1">GitHub:</span>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-info text-decoration-none"
                  >
                    {githubUrl.replace(/^https?:\/\//, "")}
                  </a>
                </div>
                <div className="text-secondary">
                  <span>Location:</span> {locationText}
                </div>
              </div>
            </div>
          </header>

          {/* Technical Skills */}
          {skills.length > 0 && (
            <section className="mb-4 pb-3 border-bottom border-secondary border-opacity-25">
              <h3 className="resume-section-title text-uppercase font-monospace fw-bold mb-3">
                Technical Skills
              </h3>
              <div className="d-flex flex-wrap gap-2">
                {skills.map((skill, idx) => (
                  <span
                    key={skill.id || `${skill.name}-${idx}`}
                    className="badge rounded-pill resume-skill-pill font-monospace py-2 px-3"
                  >
                    {skill.name}
                    {typeof skill.percentage === "number"
                      ? ` · ${skill.percentage}%`
                      : skill.level
                      ? ` (${skill.level})`
                      : ""}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Experience & Education Two-Column Grid */}
          <div className="row g-4 mb-4 pb-3 border-bottom border-secondary border-opacity-25">
            {/* Experience */}
            <div className="col-12 col-lg-6">
              <h3 className="resume-section-title text-uppercase font-monospace fw-bold mb-3">
                Experience
              </h3>

              {experiences.length === 0 ? (
                <p className="text-secondary small mb-0">
                  No experience entries added yet.
                </p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {experiences.map((exp, idx) => (
                    <div
                      key={exp.id || `${exp.title}-${idx}`}
                      className="resume-item-card rounded-3 p-3"
                    >
                      <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-1">
                        <h4 className="h6 fw-bold text-white mb-0">
                          {exp.title}
                        </h4>
                        {exp.period && (
                          <span className="badge rounded-pill timeline-date-pill font-monospace">
                            {exp.period}
                          </span>
                        )}
                      </div>

                      {exp.organization && (
                        <div className="text-info small fw-medium mb-2">
                          {exp.organization}
                        </div>
                      )}

                      {Array.isArray(exp.highlights) && exp.highlights.length > 0 && (
                        <ul className="timeline-bullets text-light text-opacity-75 small ps-3 mb-2">
                          {exp.highlights.map((pt, i) => (
                            <li key={i} className="mb-1">
                              {pt}
                            </li>
                          ))}
                        </ul>
                      )}

                      {Array.isArray(exp.tags) && exp.tags.length > 0 && (
                        <div className="d-flex flex-wrap gap-1">
                          {exp.tags.map((tag) => (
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
                  ))}
                </div>
              )}
            </div>

            {/* Education */}
            <div className="col-12 col-lg-6">
              <h3 className="resume-section-title text-uppercase font-monospace fw-bold mb-3">
                Education &amp; Certifications
              </h3>

              {education.length === 0 ? (
                <p className="text-secondary small mb-0">
                  No education entries added yet.
                </p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {education.map((edu, idx) => (
                    <div
                      key={edu.id || `${edu.title}-${idx}`}
                      className="resume-item-card rounded-3 p-3"
                    >
                      <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-1">
                        <h4 className="h6 fw-bold text-white mb-0">
                          {edu.title}
                        </h4>
                        {edu.period && (
                          <span className="badge rounded-pill timeline-date-pill font-monospace">
                            {edu.period}
                          </span>
                        )}
                      </div>

                      {edu.organization && (
                        <div className="text-info small fw-medium mb-2">
                          {edu.organization}
                        </div>
                      )}

                      {Array.isArray(edu.highlights) && edu.highlights.length > 0 && (
                        <ul className="timeline-bullets text-light text-opacity-75 small ps-3 mb-2">
                          {edu.highlights.map((pt, i) => (
                            <li key={i} className="mb-1">
                              {pt}
                            </li>
                          ))}
                        </ul>
                      )}

                      {Array.isArray(edu.tags) && edu.tags.length > 0 && (
                        <div className="d-flex flex-wrap gap-1">
                          {edu.tags.map((tag) => (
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
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Key Projects */}
          {projects.length > 0 && (
            <section>
              <h3 className="resume-section-title text-uppercase font-monospace fw-bold mb-3">
                Key Projects
              </h3>
              <div className="row g-3">
                {projects.map((project, idx) => (
                  <div
                    key={project.id || `${project.title}-${idx}`}
                    className="col-12 col-md-6"
                  >
                    <div className="resume-item-card rounded-3 p-3 h-100">
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                        <h4 className="h6 fw-bold text-white mb-0">
                          {project.title}
                        </h4>
                        {project.category && (
                          <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace">
                            {project.category}
                          </span>
                        )}
                      </div>

                      {project.summary && (
                        <p className="text-light text-opacity-75 small mb-2">
                          {project.summary}
                        </p>
                      )}

                      {Array.isArray(project.techStack) &&
                        project.techStack.length > 0 && (
                          <div className="d-flex flex-wrap gap-1">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="badge rounded-pill resume-skill-pill font-monospace"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
      )}

      {/* RIGHT TOGGLE: Uploaded Resume File */}
      {activeTab === "uploaded" && (
        <div className="resume-sheet rounded-4 p-4">
          {!hasUploadedResume ? (
            <div className="text-center py-5">
              <p className="page-subtitle mb-2">
                No resume file has been uploaded yet.
              </p>
              <p className="small text-secondary mb-0">
                Open <strong>Edit in Admin</strong>, upload your PDF or DOCX file
                from your laptop, and click <strong>Save Profile &amp; About Us</strong>.
              </p>
            </div>
          ) : isPdf ? (
            <div className="rounded-3 overflow-hidden border border-secondary border-opacity-25 bg-white">
              <iframe
                src={resumeStreamUrl}
                title={profile.resumeFileName}
                className="w-100 border-0 d-block"
                style={{ height: "75vh", minHeight: "600px" }}
              />
            </div>
          ) : (
            <div className="text-center py-5">
              <p className="text-white fw-semibold mb-2">
                {profile.resumeFileName}
              </p>
              <p className="page-subtitle small mb-4">
                Inline preview is available for PDF files; use the download button
                above to open {profile.resumeFileName}.
              </p>
              <a
                href={resumeDownloadUrl}
                download={profile.resumeFileName}
                className="btn-about-primary"
              >
                Download {profile.resumeFileName}
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
import React from "react";

export default function HeroSection({
  profile,
  projectCount = 0,
  onNavigate,
}) {
  const name = profile?.name || "Ashwini";
  const role = profile?.role || "JAVA DEVELOPER";
  const tagline =
    profile?.tagline ||
    "Crafting scalable Java backends, REST APIs, and responsive full-stack web applications with clean architecture.";

  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-lg-9">
          <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
            {role}
          </span>

          <h1 className="display-4 fw-bold text-white mb-3">
            Hi, I&apos;m <span className="text-info">{name}</span>.
            <br />I code, create, and bring web ideas to life.
          </h1>

          <p className="lead text-secondary mx-auto mb-4" style={{ maxWidth: "650px" }}>
            {tagline}
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <button
              type="button"
              className="btn-about-primary rounded-pill"
              onClick={() => onNavigate("projects")}
            >
              View My Work ({projectCount}) →
            </button>

            <button
              type="button"
              className="btn btn-outline-info rounded-pill px-4 py-2 fw-semibold"
              onClick={() => onNavigate("contact")}
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
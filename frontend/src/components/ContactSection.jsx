import React, { useState } from "react";

const rawApiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(
  /(\/api)+\/?$/,
  ""
);
const API_BASE = `${rawApiOrigin}/api`;

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection({ profile, onNavigate }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const fullName = profile?.name || "Ashwini Dipak Dhole";
  const role = profile?.role || "FRONTEND & FULL-STACK DEVELOPER";
  const email = profile?.email || "ashwini@example.com";
  const githubUrl = profile?.githubUrl || "https://github.com/ashwinidhole28";
  const location = profile?.location || "Maharashtra, India";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.message) setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject:
            formData.subject.trim() ||
            `Portfolio Inquiry from ${formData.name.trim()}`,
          message: formData.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus({
          type: "success",
          message: data?.message || "Thank you! Your message has been sent.",
        });
        setFormData(INITIAL_FORM);
      } else {
        setStatus({
          type: "danger",
          message:
            data?.message ||
            data?.errors?.[0]?.message ||
            "Could not send your message. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "danger",
        message:
          "Network error while sending your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container my-5 py-4" id="contact">
      {/* Section Header */}
      <div className="mb-4">
        <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
          GET IN TOUCH
        </span>

        <h2 className="section-heading mb-2">
          Contact <span className="text-gradient-accent">Me</span>
        </h2>

        <p className="page-subtitle mb-0" style={{ maxWidth: "600px" }}>
          Have a frontend or full-stack opportunity, project idea, or question?
          Send a note and let&apos;s build something great together.
        </p>
      </div>

      <div className="row g-4">
        {/* Left Column: Direct Contact Info & Quick Links */}
        <div className="col-12 col-lg-5">
          <div className="surface-card-elevated rounded-4 p-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-1 mb-2">
                DIRECT CHANNELS
              </span>
              <h3 className="section-heading fs-3 mb-2">
                Let&apos;s <span className="text-gradient-accent">Connect</span>
              </h3>
              <p className="page-subtitle small mb-4">
                {role} based in {location}. Reach out directly via email or
                explore my repositories and resume.
              </p>

              <div className="d-flex flex-column gap-3 mb-4">
                <div className="about-stat-box rounded-3 p-3 d-flex align-items-center gap-3">
                  <div className="about-stat-icon flex-shrink-0">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-secondary small font-monospace">
                      Email
                    </div>
                    <a
                      href={`mailto:${email}`}
                      className="text-white fw-semibold text-decoration-none text-break"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <div className="about-stat-box rounded-3 p-3 d-flex align-items-center gap-3">
                  <div className="about-stat-icon flex-shrink-0">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-secondary small font-monospace">
                      GitHub
                    </div>
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white fw-semibold text-decoration-none text-break"
                    >
                      {githubUrl.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                </div>

                <div className="about-stat-box rounded-3 p-3 d-flex align-items-center gap-3">
                  <div className="about-stat-icon flex-shrink-0">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-secondary small font-monospace">
                      Location
                    </div>
                    <div className="text-white fw-semibold">{location}</div>
                  </div>
                </div>
              </div>
            </div>

            {onNavigate && (
              <div className="d-flex flex-wrap gap-2 pt-3 border-top border-secondary border-opacity-25">
                <button
                  type="button"
                  onClick={() => onNavigate("projects")}
                  className="btn-about-secondary"
                >
                  View Projects
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("resume")}
                  className="btn-about-secondary"
                >
                  View Resume
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Message Form */}
        <div className="col-12 col-lg-7">
          <div className="surface-card-elevated rounded-4 p-4 h-100">
            <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-1 mb-2">
              SEND A MESSAGE
            </span>
            <h3 className="section-heading fs-3 mb-2">
              Start a <span className="text-gradient-accent">Conversation</span>
            </h3>
            <p className="page-subtitle small mb-4">
              Fill out the form below to send a message directly to {fullName}.
            </p>

            {status.message && (
              <div className={`alert alert-${status.type} py-2 mb-4`} role="alert">
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-12 col-sm-6">
                <label
                  htmlFor="homeContactName"
                  className="form-label text-light small"
                >
                  Your Name *
                </label>
                <input
                  id="homeContactName"
                  name="name"
                  type="text"
                  required
                  className="form-control bg-black text-white border-secondary border-opacity-50"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 col-sm-6">
                <label
                  htmlFor="homeContactEmail"
                  className="form-label text-light small"
                >
                  Your Email *
                </label>
                <input
                  id="homeContactEmail"
                  name="email"
                  type="email"
                  required
                  className="form-control bg-black text-white border-secondary border-opacity-50"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <label
                  htmlFor="homeContactSubject"
                  className="form-label text-light small"
                >
                  Subject
                </label>
                <input
                  id="homeContactSubject"
                  name="subject"
                  type="text"
                  className="form-control bg-black text-white border-secondary border-opacity-50"
                  placeholder="Frontend / Full-Stack Role, Project Collaboration..."
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <label
                  htmlFor="homeContactMessage"
                  className="form-label text-light small"
                >
                  Message *
                </label>
                <textarea
                  id="homeContactMessage"
                  name="message"
                  rows="4"
                  required
                  className="form-control bg-black text-white border-secondary border-opacity-50"
                  placeholder="Tell me about your project, team, or inquiry..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 pt-1">
                <button
                  type="submit"
                  className="btn-about-primary"
                  disabled={submitting}
                >
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
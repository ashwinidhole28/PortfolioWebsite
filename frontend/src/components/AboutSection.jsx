import React, { useEffect, useState } from "react";

const FALLBACK_AVATAR =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80";

export default function AboutSection({
  profile,
  projectCount = 0,
  onNavigate,
}) {
  const aboutHeadlineTop = profile?.aboutTitleTop || "Turning Ideas Into";
  const aboutHeadlineHighlight =
    profile?.aboutTitleHighlight || "Digital Reality";
  const aboutBio =
    profile?.aboutBio ||
    "I'm a passionate frontend and full-stack developer with a goal to create modern, user-friendly web applications that make a real impact. I love turning complex problems into simple, responsive solutions.";

  const [avatarSrc, setAvatarSrc] = useState(profile?.avatarUrl || FALLBACK_AVATAR);

  useEffect(() => {
    setAvatarSrc(profile?.avatarUrl || FALLBACK_AVATAR);
  }, [profile?.avatarUrl]);

  const stats = [
    {
      id: "exp",
      value: profile?.stat1Value || "1+ Yr",
      label: profile?.stat1Label || "Hands-on Experience",
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="18" rx="3" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <line x1="8" y1="14" x2="16" y2="14" />
        </svg>
      ),
    },
    {
      id: "projects",
      value: profile?.stat2Value || `${Math.max(projectCount, 7)}+`,
      label: profile?.stat2Label || "Projects Completed",
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      id: "quality",
      value: profile?.stat3Value || "100%",
      label: profile?.stat3Label || "Clean UI Focus",
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
    },
  ];

  return (
    <section className="container my-5 py-4">
      <div className="about-card-wrapper rounded-4 p-4 p-md-5">
        <div className="row g-5 align-items-center">
          {/* Left Column: Organic Cyan-Purple Gradient Blob + Portrait */}
          <div className="col-12 col-lg-5 d-flex justify-content-center">
            <div className="about-blob-stage position-relative d-flex align-items-center justify-content-center">
              <svg
                viewBox="0 0 420 420"
                className="about-blob-svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="aboutMainGrad"
                    x1="0%"
                    y1="50%"
                    x2="100%"
                    y2="50%"
                  >
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="52%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#9333ea" />
                  </linearGradient>
                  <linearGradient
                    id="aboutSoftGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.45" />
                  </linearGradient>
                  <clipPath id="aboutPortraitClip">
                    <path d="M214,34 C282,30 356,74 374,142 C392,210 364,296 306,342 C248,388 158,390 100,342 C42,294 24,206 48,138 C72,70 146,38 214,34 Z" />
                  </clipPath>
                </defs>

                <path
                  d="M196,24 C272,18 358,64 382,138 C406,212 376,308 312,358 C248,408 146,406 84,352 C22,298 12,198 42,126 C72,54 120,30 196,24 Z"
                  fill="url(#aboutSoftGrad)"
                  transform="rotate(-12 210 210)"
                />

                <path
                  d="M214,34 C282,30 356,74 374,142 C392,210 364,296 306,342 C248,388 158,390 100,342 C42,294 24,206 48,138 C72,70 146,38 214,34 Z"
                  fill="url(#aboutMainGrad)"
                />

                <image
                  href={avatarSrc}
                  xlinkHref={avatarSrc}
                  onError={() => setAvatarSrc(FALLBACK_AVATAR)}
                  x="25"
                  y="25"
                  width="370"
                  height="370"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#aboutPortraitClip)"
                />

                <path
                  d="M214,34 C282,30 356,74 374,142 C392,210 364,296 306,342 C248,388 158,390 100,342 C42,294 24,206 48,138 C72,70 146,38 214,34 Z"
                  fill="none"
                  stroke="rgba(125, 211, 252, 0.35)"
                  strokeWidth="2"
                />
              </svg>

              <svg
                width="34"
                height="24"
                viewBox="0 0 34 24"
                fill="none"
                className="about-squiggle"
                aria-hidden="true"
              >
                <path
                  d="M3 16L9 5L16 17L23 5L30 16"
                  stroke="#7c3aed"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Right Column: Heading, Bio, 3 Stat Cards, Gradient Hire Me Pill */}
          <div className="col-12 col-lg-7">
            <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
              ABOUT ME  
            </span>

            <h2 className="section-heading mb-3">
              {aboutHeadlineTop}
              <br />
              <span className="text-gradient-accent">
                {aboutHeadlineHighlight}
              </span>
            </h2>

            <p
              className="page-subtitle mb-4"
              style={{ maxWidth: "560px" }}
            >
              {aboutBio}
            </p>

            {/* 3 Stat Cards */}
            <div className="row g-3 mb-4">
              {stats.map((item) => (
                <div key={item.id} className="col-12 col-sm-4">
                  <div className="about-stat-box rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                    <div className="about-stat-icon flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="fw-bold text-white fs-5 lh-1 mb-1">
                        {item.value}
                      </div>
                      <div
                        className="text-secondary"
                        style={{ fontSize: "0.75rem" }}
                      >
                        {item.label}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Hire Me Gradient Pill Button */}
            <div className="d-flex flex-wrap align-items-center gap-3">
              <a
                href={`mailto:${profile?.email || "ashwini@example.com"}`}
                className="btn-about-primary"
              >
                <span>Hire Me</span>
                <span aria-hidden="true">→</span>
              </a>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("projects")}
                  className="btn-about-secondary"
                >
                  Explore Projects
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
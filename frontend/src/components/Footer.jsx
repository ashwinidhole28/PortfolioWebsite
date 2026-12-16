import React from "react";

export default function Footer({
  name = "Ashwini",
  email = "ashwini@example.com",
  githubUrl = "https://github.com/ashwinidhole28",
  linkedinUrl = "https://www.linkedin.com/in/ashwini/",
  instagramUrl = "https://instagram.com/",
  telegramUrl = "https://t.me/ashwini_dev",
  whatsappUrl = "https://wa.me/",
  projectCount = 0,
  currentPage = "home",
  onNavigate,
}) {
  const year = new Date().getFullYear();

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/ashwinidhole28",
      color: "#f5f7fa",
      icon: (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: linkedinUrl,
      color: "#0A66C2",
      icon: (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: instagramUrl,
      color: "#E1306C",
      icon: (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "Telegram",
      href: "https://t.me/ashwini_dev",
      color: "#26A5E4",
      icon: (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      href: whatsappUrl,
      color: "#25D366",
      icon: (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      ),
    },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="mt-auto pt-4 no-print">
      <div>
        <div className="surface-card-elevated p-4 p-md-5">
          {/* 3-Column Footer Grid */}
          <div className="row g-4 align-items-start pb-4 border-bottom border-secondary border-opacity-25">
            {/* Column 1: Brand & Summary */}
            <div className="col-12 col-lg-4">
              <button
                type="button"
                onClick={() => onNavigate?.("home")}
                className="btn btn-link text-decoration-none p-0 font-monospace fw-bold fs-4 text-white d-inline-flex align-items-center gap-2 mb-2"
              >
                <span className="text-gradient-accent">&lt;/&gt;</span>
                <span>{name}.dev</span>
              </button>

              <p className="page-subtitle small mb-3">
                Crafting clean, responsive React interfaces, full-stack web apps,
                and intuitive developer experiences.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-2">
                <span className="timeline-tag-pill rounded-pill font-monospace">
                  {projectCount} {projectCount === 1 ? "Project" : "Projects"}
                </span>
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="small text-info text-decoration-none font-monospace"
                  >
                    {email}
                  </a>
                )}
              </div>
            </div>

            {/* Column 2: Navbar-Styled Navigation */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="page-eyebrow mb-3">Navigation</div>
              <nav
                aria-label="Footer navigation"
                className="d-flex flex-wrap align-items-center gap-2"
              >
                {navItems.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate?.(item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={
                        isActive
                          ? "btn-about-primary py-1 px-3 small"
                          : "btn-about-secondary py-1 px-3 small"
                      }
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Column 3: Social & Messaging */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="page-eyebrow mb-3">Social &amp; Messaging</div>
              <p className="page-subtitle small mb-3">
                Connect with me on GitHub, LinkedIn, Instagram, Telegram, or
                WhatsApp.
              </p>

              <div className="d-flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="btn-about-secondary py-2 px-3 small d-inline-flex align-items-center gap-2 text-decoration-none"
                  >
                    <span
                      style={{ color: social.color }}
                      className="d-inline-flex align-items-center"
                    >
                      {social.icon}
                    </span>
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-4 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small text-secondary">
            <div>
              © {year} <span className="text-white fw-semibold">{name}</span>.
              All rights reserved.
            </div>
            <div className="font-monospace">
              Built with <span className="text-info">React</span> &amp;{" "}
              <span className="text-info">Bootstrap</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
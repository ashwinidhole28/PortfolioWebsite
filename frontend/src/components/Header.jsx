import React, { useState } from "react";

export default function Header({ name = "Ashwini", currentPage, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  const firstName = (name || "Ashwini").trim().split(/\s+/)[0];

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
   
  ];

  const handleSelect = (pageId) => {
    onNavigate?.(pageId);
    setIsOpen(false);
  };

  return (
    <header
      className="sticky-top border-bottom border-secondary border-opacity-25 no-print"
      style={{
        backgroundColor: "rgba(7, 9, 19, 0.88)",
        backdropFilter: "blur(12px)",
        zIndex: 1030,
      }}
    >
      <nav
        aria-label="Main navigation"
        className="container py-2 py-lg-3 d-flex flex-wrap flex-lg-nowrap justify-content-between align-items-center gap-2"
      >
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="btn btn-link text-decoration-none p-0 font-monospace fw-bold fs-5 text-white d-inline-flex align-items-center gap-2 flex-shrink-0"
        >
          <span className="text-gradient-accent">&lt;/&gt;</span>
          <span>{firstName}.dev</span>
        </button>

        {/* Mobile Hamburger Button (< lg) */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="btn-about-secondary d-lg-none py-2 px-3 d-inline-flex align-items-center justify-content-center"
        >
          {isOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {/* Navigation Links */}
        <div
          className={`${
            isOpen ? "d-flex" : "d-none"
          } d-lg-flex flex-column flex-lg-row align-items-stretch align-items-lg-center justify-content-lg-end gap-2 pt-2 pt-lg-0 ${
            isOpen ? "w-100" : ""
          }`}
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "btn-about-primary py-2 py-lg-1 px-3 small text-start text-lg-center"
                    : "btn-about-secondary py-2 py-lg-1 px-3 small text-start text-lg-center"
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
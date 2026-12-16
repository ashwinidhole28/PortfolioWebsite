import React from "react";
import AboutSection from "../components/AboutSection";

export default function AboutPage({ profile, projectCount = 0, onNavigate }) {
  const focusTitle =
    profile?.focusTitle || "Responsive Frontend & Clean Full-Stack Architecture";
  const focusDescription =
    profile?.focusDescription ||
    `From interactive React & Bootstrap interfaces to structured REST APIs and relational SQL databases, I focus on building maintainable apps (${Math.max(
      projectCount,
      1
    )}+ built) with smooth user experiences.`;

  const backgroundTitle =
    profile?.backgroundTitle || "BSc in Information Technology";
  const backgroundDescription =
    profile?.backgroundDescription ||
    "Experienced in building full-stack web applications using React, JavaScript, Node.js, ASP.NET Core MVC, Java, and SQL Server / MySQL.";

  return (
    <div className="py-3 pb-5">
      <AboutSection
        profile={profile}
        projectCount={projectCount}
        onNavigate={onNavigate}
      />

      <section className="container mt-4">
        <div className="row g-4">
          <div className="col-12 col-md-6">
            <div className="about-stat-box rounded-4 p-4 h-100">
              <div className="page-eyebrow mb-2">What I Focus On</div>
              <h2 className="section-heading mb-2">{focusTitle}</h2>
              <p className="page-subtitle mb-0">{focusDescription}</p>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="about-stat-box rounded-4 p-4 h-100">
              <div className="page-eyebrow mb-2">Education &amp; Background</div>
              <h2 className="section-heading mb-2">{backgroundTitle}</h2>
              <p className="page-subtitle mb-0">{backgroundDescription}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
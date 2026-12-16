import React from "react";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import ExperienceEducationSection from "../components/ExperienceEducationSection";
import ProjectCard from "../components/ProjectCard";
import ResumeCtaButton from "../components/ResumeCtaButton";
import ContactSection from "../components/ContactSection";

const BASE_CODE_SNIPPETS = [
  `const [projects, setProjects] = useState([]); useEffect(() => { fetch("/api/projects").then(r => r.json()).then(setProjects); }, []);`,
  `app.get("/api/profile/resume", async (req, res) => { const { recordset } = await pool.request().query("SELECT resume_file_data FROM dbo.Profile"); res.send(recordset[0]); });`,
  `EXEC dbo.sp_UpsertProfile @Name = N'Ashwini Dipak Dhole', @Role = N'Full-Stack Developer', @ResumeMimeType = N'application/pdf';`,
  `export const CyberAuroraCard = ({ title, stack }) => (<article className="surface-card-elevated rounded-4 p-4"><h3>{title}</h3></article>);`,
  `router.put("/api/projects/:id", verifyAdminToken, async (req, res) => { const updated = await updateProjectById(req.params.id, req.body); res.json(updated); });`,
  `SELECT p.id, p.title, p.featured, p.tech_stack FROM dbo.Projects p WHERE p.featured = 1 ORDER BY p.display_order ASC;`,
  `const handleCompressImage = (file, maxWidth = 1200) => new Promise((resolve) => { const canvas = document.createElement("canvas"); resolve(canvas.toDataURL("image/webp", 0.82)); });`,
  `:root { --bg-void: #08090f; --accent-purple: #8b5cf6; --accent-cyan: #06b6d4; } .text-gradient-accent { background: linear-gradient(135deg, #8b5cf6, #06b6d4); }`,
];

const CODE_WATERMARK_LINES = Array.from({ length: 70 }, (_, i) => {
  const s1 = BASE_CODE_SNIPPETS[i % BASE_CODE_SNIPPETS.length];
  const s2 = BASE_CODE_SNIPPETS[(i + 3) % BASE_CODE_SNIPPETS.length];
  const s3 = BASE_CODE_SNIPPETS[(i + 5) % BASE_CODE_SNIPPETS.length];
  return `/* 0${(i % 9) + 1} */  ${s1}    ${s2}    ${s3}`;
});

export default function Home({
  profile,
  skills,
  projects,
  experiences,
  education,
  onNavigate,
  onOpenProjectModal,
}) {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="home-flow position-relative pt-3 pb-5">
  
     {/* Subtle Left-Half Code Watermark Layer */}
      <div
        aria-hidden="true"
        className="position-fixed top-0 start-0 vh-100 overflow-hidden user-select-none"
        style={{
          width: "50vw", // Keeps the code watermark strictly on the left half
          zIndex: 0,
          pointerEvents: "none",
          opacity: 0.055,
          fontFamily: "monospace",
          fontSize: "0.78rem",
          lineHeight: "1.8",
          color: "#06b6d4",
          whiteSpace: "nowrap",
          paddingLeft: "0.5rem",
          // Soft fade-out at the center seam so it doesn't cut off harshly
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%)",
        }}
      >
        {CODE_WATERMARK_LINES.map((line, idx) => (
          <div key={idx}>{line}</div>
        ))}
      </div>

      {/* Foreground Content */}
      <div className="position-relative" style={{ zIndex: 1 }}>
        {/* 1. Hero / Home Intro */}
        <div className="home-section-block">
          <HeroSection
            profile={profile}
            projectCount={projects.length}
            onNavigate={onNavigate}
          />
        </div>

        {/* 2. About Me */}
        <div className="home-section-block">
          <AboutSection
            profile={profile}
            projectCount={projects.length}
            onNavigate={onNavigate}
          />
        </div>

        {/* 3. Interactive Skills Dial */}
        <div className="home-section-block">
          <SkillsSection skills={skills} />
        </div>

        {/* 4. Experience & Education */}
        <div className="home-section-block">
          <ExperienceEducationSection
            experiences={experiences}
            education={education}
          />
        </div>

        {/* 5. Selected Projects */}
        <div className="home-section-block">
          <section className="container">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
              <div>
                <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
                  FEATURED WORK
                </span>
                <h2 className="section-heading mb-0">
                  Selected <span className="text-gradient-accent">Projects</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="btn-about-secondary"
              >
                View All Projects ({projects.length}) →
              </button>
            </div>

            <div className="row g-4">
              {featuredProjects.map((project, idx) => (
                <div key={project.id} className="col-12 col-md-6 col-lg-4">
                  <ProjectCard
                    project={project}
                    index={idx}
                    onSelect={onOpenProjectModal}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 6. Resume CTA */}
        <div className="home-section-block">
          <section className="container">
            <ResumeCtaButton onNavigate={onNavigate} />
          </section>
        </div>

        {/* 7. Contact Section Before Footer */}
        <div className="home-section-block home-section-last">
          <ContactSection profile={profile} onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
} 
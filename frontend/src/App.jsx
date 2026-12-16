import React, { useEffect, useState } from "react";
import ResumePage from "./pages/ResumePage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ExperiencePage from "./pages/ExperiencePage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import "./App.css";

const rawApiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:5000")
  .trim()
  .replace(/\/+$/, "");
const API_BASE = rawApiOrigin.endsWith("/api")
  ? rawApiOrigin
  : `${rawApiOrigin}/api`;

const CACHE_KEY = "portfolio_cache_v1";

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const DEFAULT_PROFILE = {
  name: "Ashwini",
  role: "FRONTEND & FULL-STACK DEVELOPER",
  tagline:
    "Crafting responsive React interfaces, REST APIs, and database-driven applications with clean architecture and modern UI polish.",
  email: "ashwini@example.com",
  githubUrl: "https://github.com/ashwinidhole28",
  linkedinUrl: "",
  instagramUrl: "https://instagram.com/",
  telegramUrl: "https://t.me/",
  whatsappUrl: "https://wa.me/",
  location: "Maharashtra, India",
  avatarUrl: "",
  aboutTitleTop: "Turning Ideas Into",
  aboutTitleHighlight: "Digital Reality",
  aboutBio:
    "I'm a passionate frontend and full-stack developer with a goal to create modern, user-friendly web applications that make a real impact. I love turning complex problems into simple, responsive solutions.",
  stat1Value: "1+ Yr",
  stat1Label: "Experience",
  stat2Value: "10+",
  stat2Label: "Projects Completed",
  stat3Value: "100%",
  stat3Label: "Clean UI Focus",
};

const DEFAULT_SKILLS = [];

const DEFAULT_EXPERIENCES = [
  {
    id: "exp-1",
    period: "2025 - Present",
    title: "Frontend Developer",
    organization: "nGauge",
    highlights: [
      "Building responsive web applications using React.js and modern frontend stacks",
      "Optimizing UI components, split-pane developer tools, and API integrations",
    ],
    tags: ["React", "JavaScript", "Bootstrap 5", "REST APIs"],
  },
  {
    id: "exp-2",
    period: "2024 - 2025",
    title: "Frontend Engineer Intern",
    organization: "Web Tech Labs",
    highlights: [
      "Developed UI prototypes, modular components, and responsive dashboards",
      "Collaborated on cross-functional client web portals and state management",
    ],
    tags: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
  },
];

const DEFAULT_EDUCATION = [
  {
    id: "edu-1",
    period: "2021 - 2024",
    title: "BSc in Information Technology",
    organization: "University of Mumbai",
    highlights: [
      "Specialized in software engineering, database management, and web architectures",
      "Completed final-year project: E-commerce web application with product catalog",
    ],
    tags: ["Software Engineering", "Database Systems", "Web Development"],
  },
  {
    id: "edu-2",
    period: "2025",
    title: "Advanced Java Programming",
    organization: "Anudip Foundation",
    highlights: [
      "Intensive technical certification program focusing on core and advanced Java",
      "Hands-on projects on object-oriented programming, data structures, and SQL",
    ],
    tags: ["Java", "SQL Server", "OOP", "Data Structures"],
  },
];

const DEFAULT_PROJECTS = [
  {
    id: "p1",
    title: "Cyber Aurora Code Reviewer",
    category: "AI / Tools",
    summary:
      "Split-pane dark-mode code review studio powered by React, Express, and Gemini AI for instant JavaScript feedback.",
    techStack: ["React", "Bootstrap", "Node.js", "Express", "Gemini API"],
    liveUrl: "",
    repoUrl: "https://github.com/ashwinidhole28",
    featured: true,
  },
  {
    id: "p2",
    title: "Employee Management CRUD",
    category: "Full-Stack",
    summary:
      "Enterprise employee directory with stored procedures, validation annotations, and cascading Country/State/City selectors.",
    techStack: ["ASP.NET Core MVC", "C#", "ADO.NET", "SQL Server"],
    liveUrl: "",
    repoUrl: "https://github.com/ashwinidhole28",
    featured: true,
  },
  {
    id: "p3",
    title: "Optical Showroom Storefront",
    category: "Frontend",
    summary:
      "Responsive eyewear catalog and frame-browsing e-commerce interface with category filtering and product detail modals.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    liveUrl: "",
    repoUrl: "https://github.com/ashwinidhole28",
    featured: true,
  },
];

const CODE_LINES = Array.from(
  { length: 28 },
  (_, i) =>
    `const build_${i} = async (req, res) => { return await db.query("SELECT * FROM projects WHERE active = true"); }; // <DynamicPortfolio />`
);

const VALID_PAGES = new Set([
  "home",
  "about",
  "experience",
  "projects",
  "resume",
  "contact",
  "admin",
]);

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  return VALID_PAGES.has(hash) ? hash : "home";
}

function mergeProfile(base, incoming) {
  if (!incoming) return base;
  const cleaned = Object.fromEntries(
    Object.entries(incoming).filter(
      ([k, v]) => v !== null && v !== undefined && (v !== "" || k === "avatarUrl")
    )
  );
  return { ...base, ...cleaned };
}

function getAuthHeaders(includeJson = true) {
  const token = sessionStorage.getItem("portfolio_admin_token") || "";
  return {
    ...(includeJson ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export default function App() {
  const initialCache = readCache();

  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isInitialLoading, setIsInitialLoading] = useState(!initialCache);

  const [profile, setProfile] = useState(
    initialCache?.profile || DEFAULT_PROFILE
  );
  const [skills, setSkills] = useState(initialCache?.skills || DEFAULT_SKILLS);
  const [projects, setProjects] = useState(
    initialCache?.projects || DEFAULT_PROJECTS
  );

  const [experiences, setExperiences] = useState(() => {
    if (initialCache?.experiences) return initialCache.experiences;
    const saved = localStorage.getItem("portfolio_experiences");
    return saved ? JSON.parse(saved) : DEFAULT_EXPERIENCES;
  });

  const [education, setEducation] = useState(() => {
    if (initialCache?.education) return initialCache.education;
    const saved = localStorage.getItem("portfolio_education");
    return saved ? JSON.parse(saved) : DEFAULT_EDUCATION;
  });

  const handleAuthFailure = (res) => {
    if (res.status === 401 || res.status === 403) {
      sessionStorage.removeItem("portfolio_admin_token");
      setCurrentPage("home");
      return true;
    }
    return false;
  };

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function fetchPortfolioData() {
      try {
        const [profileRes, skillsRes, projectsRes, expRes, eduRes] =
          await Promise.all([
            fetch(`${API_BASE}/profile`),
            fetch(`${API_BASE}/skills`),
            fetch(`${API_BASE}/projects`),
            fetch(`${API_BASE}/experiences`),
            fetch(`${API_BASE}/education`),
          ]);

        if (!isMounted) return;

        if (profileRes.ok) {
          const profileData = await profileRes.json();
          if (profileData) {
            setProfile((prev) => mergeProfile(prev, profileData));
          }
        }

        if (skillsRes.ok) {
          const skillsData = await skillsRes.json();
          if (Array.isArray(skillsData)) {
            setSkills(skillsData);
          }
        }

        if (projectsRes.ok) {
          const projectsData = await projectsRes.json();
          if (Array.isArray(projectsData) && projectsData.length > 0) {
            setProjects(projectsData);
          }
        }

        if (expRes?.ok) {
          const expData = await expRes.json();
          if (Array.isArray(expData) && expData.length > 0) {
            setExperiences(expData);
          }
        }

        if (eduRes?.ok) {
          const eduData = await eduRes.json();
          if (Array.isArray(eduData) && eduData.length > 0) {
            setEducation(eduData);
          }
        }
      } catch (err) {
        console.error("Error fetching portfolio data from API:", err);
      } finally {
        if (isMounted) {
          setIsInitialLoading(false);
        }
      }
    }

    fetchPortfolioData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Keep localStorage cache synchronized with latest state once initial load completes
  useEffect(() => {
    if (isInitialLoading) return;
    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          profile,
          skills,
          projects,
          experiences,
          education,
        })
      );
      localStorage.setItem("portfolio_experiences", JSON.stringify(experiences));
      localStorage.setItem("portfolio_education", JSON.stringify(education));
    } catch (err) {
      console.error("Failed to write portfolio cache:", err);
    }
  }, [isInitialLoading, profile, skills, projects, experiences, education]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const handleUpdateProfile = async (updatedProfile) => {
    setProfile(updatedProfile);
    try {
      const res = await fetch(`${API_BASE}/profile`, {
        method: "PUT",
        headers: getAuthHeaders(true),
        body: JSON.stringify(updatedProfile),
      });
      if (handleAuthFailure(res)) return;
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        console.error("Failed to save profile:", errData);
      }
    } catch (err) {
      console.error("Network error saving profile:", err);
    }
  };

  const handleAddProject = async (newProject) => {
    const projectWithId = {
      ...newProject,
      id: newProject.id || `p-${Date.now()}`,
    };
    setProjects((prev) => [projectWithId, ...prev]);

    try {
      const res = await fetch(`${API_BASE}/projects`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify(projectWithId),
      });
      if (handleAuthFailure(res)) return;
      if (res.ok) {
        const saved = await res.json();
        if (saved && saved.id) {
          setProjects((prev) =>
            prev.map((p) => (p.id === projectWithId.id ? saved : p))
          );
        }
      } else {
        console.error("Failed to add project:", await res.text());
      }
    } catch (err) {
      console.error("Network error adding project:", err);
    }
  };

  const handleUpdateProject = async (updatedProject) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );

    try {
      const res = await fetch(
        `${API_BASE}/projects/${encodeURIComponent(updatedProject.id)}`,
        {
          method: "PUT",
          headers: getAuthHeaders(true),
          body: JSON.stringify(updatedProject),
        }
      );
      if (handleAuthFailure(res)) return;
      if (!res.ok) {
        console.error("Failed to update project:", await res.text());
      }
    } catch (err) {
      console.error("Network error updating project:", err);
    }
  };

  const handleDeleteProject = async (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    try {
      const res = await fetch(`${API_BASE}/projects/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: getAuthHeaders(false),
      });
      if (handleAuthFailure(res)) return;
      if (!res.ok) {
        console.error("Failed to delete project:", await res.text());
      }
    } catch (err) {
      console.error("Network error deleting project:", err);
    }
  };

  const handleAddSkill = async (newSkill) => {
    const skillWithId = {
      ...newSkill,
      id: newSkill.id || `s-${Date.now()}`,
    };
    setSkills((prev) => [...prev, skillWithId]);

    try {
      const res = await fetch(`${API_BASE}/skills`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify(skillWithId),
      });
      if (handleAuthFailure(res)) return;
      if (res.ok) {
        const saved = await res.json();
        if (saved && saved.id) {
          setSkills((prev) =>
            prev.map((s) => (s.id === skillWithId.id ? saved : s))
          );
        }
      } else {
        console.error("Failed to add skill:", await res.text());
      }
    } catch (err) {
      console.error("Network error adding skill:", err);
    }
  };

  const handleDeleteSkill = async (idOrName) => {
    setSkills((prev) => prev.filter((s) => (s.id || s.name) !== idOrName));
    try {
      const res = await fetch(
        `${API_BASE}/skills/${encodeURIComponent(idOrName)}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(false),
        }
      );
      if (handleAuthFailure(res)) return;
      if (!res.ok) {
        console.error("Failed to delete skill:", await res.text());
      }
    } catch (err) {
      console.error("Network error deleting skill:", err);
    }
  };

  const handleAddExperience = async (newExp) => {
    const expWithId = {
      ...newExp,
      id: newExp.id || `exp-${Date.now()}`,
    };
    setExperiences((prev) => [expWithId, ...prev]);

    try {
      const res = await fetch(`${API_BASE}/experiences`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify(expWithId),
      });
      if (handleAuthFailure(res)) return;
      if (res.ok) {
        const saved = await res.json();
        if (saved && saved.id) {
          setExperiences((prev) =>
            prev.map((item) => (item.id === expWithId.id ? saved : item))
          );
        }
      } else {
        console.error("Failed to add experience:", await res.text());
      }
    } catch (err) {
      console.error("Network error adding experience:", err);
    }
  };

  const handleDeleteExperience = async (id) => {
    setExperiences((prev) => prev.filter((item) => item.id !== id));
    try {
      const res = await fetch(`${API_BASE}/experiences/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: getAuthHeaders(false),
      });
      if (handleAuthFailure(res)) return;
      if (!res.ok) {
        console.error("Failed to delete experience:", await res.text());
      }
    } catch (err) {
      console.error("Network error deleting experience:", err);
    }
  };

  const handleAddEducation = async (newEdu) => {
    const eduWithId = {
      ...newEdu,
      id: newEdu.id || `edu-${Date.now()}`,
    };
    setEducation((prev) => [eduWithId, ...prev]);

    try {
      const res = await fetch(`${API_BASE}/education`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify(eduWithId),
      });
      if (handleAuthFailure(res)) return;
      if (res.ok) {
        const saved = await res.json();
        if (saved && saved.id) {
          setEducation((prev) =>
            prev.map((item) => (item.id === eduWithId.id ? saved : item))
          );
        }
      } else {
        console.error("Failed to add education:", await res.text());
      }
    } catch (err) {
      console.error("Network error adding education:", err);
    }
  };

  const handleDeleteEducation = async (id) => {
    setEducation((prev) => prev.filter((item) => item.id !== id));
    try {
      const res = await fetch(`${API_BASE}/education/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: getAuthHeaders(false),
      });
      if (handleAuthFailure(res)) return;
      if (!res.ok) {
        console.error("Failed to delete education:", await res.text());
      }
    } catch (err) {
      console.error("Network error deleting education:", err);
    }
  };

  const handleResetDemoData = async () => {
    localStorage.removeItem(CACHE_KEY);
    setProfile(DEFAULT_PROFILE);
    setSkills(DEFAULT_SKILLS);
    setExperiences(DEFAULT_EXPERIENCES);
    setEducation(DEFAULT_EDUCATION);
    setProjects(DEFAULT_PROJECTS);
    await handleUpdateProfile(DEFAULT_PROFILE);
  };

  if (isInitialLoading && currentPage !== "admin") {
    return (
      <div
        data-bs-theme="dark"
        className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-black text-light"
      >
        <div
          className="spinner-border text-info mb-3"
          role="status"
          style={{ width: "2.5rem", height: "2.5rem" }}
        >
          <span className="visually-hidden">Loading portfolio...</span>
        </div>
        <p className="text-secondary font-monospace small mb-0">
          Loading portfolio...
        </p>
      </div>
    );
  }

  return (
    <div
      data-bs-theme="dark"
      className="min-vh-100 d-flex flex-column position-relative"
    >
      {currentPage !== "home" && (
        <div className="code-watermark" aria-hidden="true">
          {CODE_LINES.map((line, idx) => (
            <div key={idx}>{line}</div>
          ))}
        </div>
      )}

      <div className="app-foreground d-flex flex-column min-vh-100">
        <Header
          name={profile.name}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        />

        <main className="flex-grow-1">
          {currentPage === "home" && (
            <Home
              profile={profile}
              skills={skills}
              projects={projects}
              experiences={experiences}
              education={education}
              onNavigate={setCurrentPage}
              onOpenProjectModal={setSelectedProject}
            />
          )}

          {currentPage === "about" && (
            <AboutPage
              profile={profile}
              projectCount={projects.length}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === "experience" && (
            <ExperiencePage
              experiences={experiences}
              education={education}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === "projects" && (
            <ProjectsPage
              projects={projects}
              onOpenProjectModal={setSelectedProject}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === "resume" && (
            <ResumePage
              profile={profile}
              skills={skills}
              experiences={experiences}
              education={education}
              projects={projects}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === "contact" && (
            <ContactPage
              profile={profile}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === "admin" && (
            <AdminPage
              profile={profile}
              skills={skills}
              projects={projects}
              experiences={experiences}
              education={education}
              onUpdateProfile={handleUpdateProfile}
              onAddProject={handleAddProject}
              onUpdateProject={handleUpdateProject}
              onDeleteProject={handleDeleteProject}
              onAddSkill={handleAddSkill}
              onDeleteSkill={handleDeleteSkill}
              onAddExperience={handleAddExperience}
              onDeleteExperience={handleDeleteExperience}
              onAddEducation={handleAddEducation}
              onDeleteEducation={handleDeleteEducation}
              onResetDemoData={handleResetDemoData}
            />
          )}
        </main>

        <Footer
          name={profile?.name || "Ashwini"}
          email={profile?.email}
          githubUrl={profile?.githubUrl}
          linkedinUrl={profile?.linkedinUrl || ""}
          instagramUrl={profile?.instagramUrl}
          telegramUrl={profile?.telegramUrl}
          whatsappUrl={profile?.whatsappUrl}
          projectCount={projects.length}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
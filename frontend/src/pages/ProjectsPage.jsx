import React, { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";

export default function ProjectsPage({ projects = [], onOpenProjectModal }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const unique = new Set(["All"]);
    projects.forEach((p) => {
      if (p.category) unique.add(p.category);
    });
    return Array.from(unique);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title?.toLowerCase().includes(q) ||
        project.summary?.toLowerCase().includes(q) ||
        (Array.isArray(project.techStack) &&
          project.techStack.some((t) => t.toLowerCase().includes(q)));

      return matchesCategory && matchesQuery;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div className="container py-5">
      <div className="mb-4">
        <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
          PORTFOLIO SHOWCASE
        </span>

        <h1 className="section-heading mb-2">
          All <span className="text-gradient-accent">Projects</span>
        </h1>

        <p className="page-subtitle mb-0">
          Browse full-stack, frontend, backend, and AI-powered applications.
        </p>
      </div>

      {/* Category Filter Pills & Search */}
      <div className="surface-card-elevated rounded-4 p-3 p-md-4 mb-4">
        <div className="row g-3 align-items-center justify-content-between">
          <div className="col-12 col-lg-auto d-flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    isActive ? "btn-about-primary" : "btn-about-secondary"
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="col-12 col-lg-4">
            <input
              type="search"
              className="form-control bg-black text-white border-secondary border-opacity-50"
              placeholder="Search by title, stack, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="surface-card-elevated rounded-4 p-5 text-center">
          <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
            NO MATCHES
          </span>

          <h2 className="section-heading mb-2">
            No projects <span className="text-gradient-accent">found</span>
          </h2>

          <p className="page-subtitle mb-3">
            Try clearing your search filter or selecting another category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="btn-about-secondary"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {filteredProjects.map((project, idx) => (
            <div key={project.id} className="col-12 col-md-6 col-lg-4">
              <ProjectCard
                project={project}
                index={idx}
                onSelect={onOpenProjectModal}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
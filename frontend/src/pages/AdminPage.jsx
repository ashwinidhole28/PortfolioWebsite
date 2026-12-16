import React, { useEffect, useState } from "react";

const rawApiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(
  /\/+$/,
  ""
);
const API_BASE = rawApiOrigin.endsWith("/api") ? rawApiOrigin : `${rawApiOrigin}/api`;

const EMPTY_PROJECT = {
  title: "",
  category: "Full-Stack",
  summary: "",
  techStackText: "",
  liveUrl: "",
  repoUrl: "",
  imageUrl: "",
  featured: true,
};

const EMPTY_EXPERIENCE = {
  title: "",
  organization: "",
  period: "",
  location: "",
  highlightsText: "",
  tagsText: "",
};

const EMPTY_EDUCATION = {
  title: "",
  organization: "",
  period: "",
  score: "",
  details: "",
};

export default function AdminPage({
  profile,
  skills = [],
  projects = [],
  experiences = [],
  education = [],
  onUpdateProfile,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onAddSkill,
  onDeleteSkill,
  onAddExperience,
  onDeleteExperience,
  onAddEducation,
  onDeleteEducation,
}) {
  const [adminToken, setAdminToken] = useState(
    () => sessionStorage.getItem("portfolio_admin_token") || ""
  );
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [profileForm, setProfileForm] = useState({
    name: profile?.name || "",
    role: profile?.role || "",
    tagline: profile?.tagline || "",
    email: profile?.email || "",
    githubUrl: profile?.githubUrl || "",
    location: profile?.location || "",
    avatarUrl: profile?.avatarUrl || "",
    aboutTitleTop: profile?.aboutTitleTop || "Turning Ideas Into",
    aboutTitleHighlight: profile?.aboutTitleHighlight || "Digital Reality",
    aboutBio: profile?.aboutBio || "",
    stat1Value: profile?.stat1Value || "1+ Yr",
    stat1Label: profile?.stat1Label || "Experience",
    stat2Value: profile?.stat2Value || "10+",
    stat2Label: profile?.stat2Label || "Projects Completed",
    stat3Value: profile?.stat3Value || "100%",
    stat3Label: profile?.stat3Label || "Clean UI Focus",
    resumeFileName: profile?.resumeFileName || "",
    resumeMimeType: profile?.resumeMimeType || "",
    resumeFileData: "",
  });

  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [expForm, setExpForm] = useState(EMPTY_EXPERIENCE);
  const [eduForm, setEduForm] = useState(EMPTY_EDUCATION);
  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState("Intermediate");
  const [skillPercentage, setSkillPercentage] = useState(80);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setProfileForm((prev) => ({
      name: profile?.name || "",
      role: profile?.role || "",
      tagline: profile?.tagline || "",
      email: profile?.email || "",
      githubUrl: profile?.githubUrl || "",
      location: profile?.location || "",
      avatarUrl: profile?.avatarUrl || "",
      aboutTitleTop: profile?.aboutTitleTop || "Turning Ideas Into",
      aboutTitleHighlight: profile?.aboutTitleHighlight || "Digital Reality",
      aboutBio: profile?.aboutBio || "",
      stat1Value: profile?.stat1Value || "1+ Yr",
      stat1Label: profile?.stat1Label || "Experience",
      stat2Value: profile?.stat2Value || "10+",
      stat2Label: profile?.stat2Label || "Projects Completed",
      stat3Value: profile?.stat3Value || "100%",
      stat3Label: profile?.stat3Label || "Clean UI Focus",
      resumeFileName: profile?.resumeFileName || "",
      resumeMimeType: profile?.resumeMimeType || "",
      resumeFileData: prev.resumeFileData || "",
    }));
  }, [profile]);

  const notify = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 420;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.85);
        setProfileForm((prev) => ({ ...prev, avatarUrl: compressedDataUrl }));
        notify("Photo loaded — click 'Save Profile & About Us' to store it.");
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 6 * 1024 * 1024) {
      notify("Please choose a resume file under 6 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProfileForm((prev) => ({
        ...prev,
        resumeFileName: file.name,
        resumeMimeType: file.type || "application/pdf",
        resumeFileData: reader.result,
      }));
      notify(`Loaded "${file.name}" — click 'Save Profile & About Us' to store it.`);
    };
    reader.readAsDataURL(file);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!passwordInput.trim()) return;
    setLoggingIn(true);
    setAuthError("");

    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token) {
        throw new Error(data.error || "Invalid admin password.");
      }

      sessionStorage.setItem("portfolio_admin_token", data.token);
      setAdminToken(data.token);
      setPasswordInput("");
    } catch (err) {
      setAuthError(err.message || "Login failed.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("portfolio_admin_token");
    setAdminToken("");
  };

  if (!adminToken) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-5">
            <div className="surface-card-elevated rounded-4 p-4">
              <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
                RESTRICTED ACCESS
              </span>
              <h1 className="section-heading fs-2 mb-2">
                Admin <span className="text-gradient-accent">Login</span>
              </h1>
              <p className="page-subtitle small mb-4">
                Enter your admin password to manage profile picture, about stats, experience, education, skills, and projects.
              </p>

              {authError && (
                <div className="alert alert-danger py-2 mb-3" role="alert">
                  {authError}
                </div>
              )}

              <form onSubmit={handleLogin} className="d-flex flex-column gap-3">
                <div>
                  <label htmlFor="adminPassword" className="form-label text-light small">
                    Admin Password
                  </label>
                  <input
                    id="adminPassword"
                    type="password"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Enter admin password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-about-primary rounded-pill justify-content-center"
                  disabled={loggingIn}
                >
                  {loggingIn ? "Verifying..." : "Unlock Admin Panel"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile?.({ ...profile, ...profileForm });
    setProfileForm((prev) => ({ ...prev, resumeFileData: "" }));
    notify("Profile picture, resume file, identity & About Us details saved.");
  };

  const handleSkillSubmit = (e) => {
    e.preventDefault();
    if (!skillName.trim()) return;
    const parsedPct = Math.min(100, Math.max(0, Number(skillPercentage) || 0));

    onAddSkill?.({
      id: `skill-${Date.now()}`,
      name: skillName.trim(),
      level: skillLevel,
      percentage: parsedPct,
    });
    setSkillName("");
    setSkillPercentage(80);
    notify("Skill added.");
  };

  const handleExperienceSubmit = (e) => {
    e.preventDefault();
    if (!expForm.title.trim() || !expForm.organization.trim()) return;

    onAddExperience?.({
      id: `exp-${Date.now()}`,
      title: expForm.title.trim(),
      organization: expForm.organization.trim(),
      period: expForm.period.trim(),
      location: expForm.location.trim(),
      highlights: expForm.highlightsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      tags: expForm.tagsText
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    });

    setExpForm(EMPTY_EXPERIENCE);
    notify("Experience added.");
  };

  const handleEducationSubmit = (e) => {
    e.preventDefault();
    if (!eduForm.title.trim() || !eduForm.organization.trim()) return;

    onAddEducation?.({
      id: `edu-${Date.now()}`,
      title: eduForm.title.trim(),
      organization: eduForm.organization.trim(),
      degree: eduForm.title.trim(),
      institution: eduForm.organization.trim(),
      period: eduForm.period.trim(),
      score: eduForm.score.trim(),
      details: eduForm.details.trim(),
      highlights: [
        ...(eduForm.score.trim() ? [`Score: ${eduForm.score.trim()}`] : []),
        ...(eduForm.details.trim() ? [eduForm.details.trim()] : []),
      ],
      tags: eduForm.score.trim() ? [eduForm.score.trim()] : [],
    });

    setEduForm(EMPTY_EDUCATION);
    notify("Education added.");
  };

  const handleProjectImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 800;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.85);
        setProjectForm((prev) => ({ ...prev, imageUrl: compressed }));
        notify("Project image loaded.");
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleEditProjectClick = (project) => {
    setEditingProjectId(project.id);
    setProjectForm({
      title: project.title || "",
      category: project.category || "Full-Stack",
      summary: project.summary || "",
      techStackText: Array.isArray(project.techStack)
        ? project.techStack.join(", ")
        : "",
      liveUrl: project.liveUrl || "",
      repoUrl: project.repoUrl || "",
      imageUrl: project.imageUrl || "",
      featured: Boolean(project.featured),
    });
  };

  const handleCancelEditProject = () => {
    setEditingProjectId(null);
    setProjectForm(EMPTY_PROJECT);
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;

    const payload = {
      id: editingProjectId || `p-${Date.now()}`,
      title: projectForm.title.trim(),
      category: projectForm.category,
      summary: projectForm.summary.trim(),
      techStack: projectForm.techStackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      liveUrl: projectForm.liveUrl.trim(),
      repoUrl: projectForm.repoUrl.trim(),
      imageUrl: projectForm.imageUrl.trim(),
      featured: Boolean(projectForm.featured),
    };

    if (editingProjectId) {
      onUpdateProject?.(payload);
      notify("Project updated.");
      setEditingProjectId(null);
    } else {
      onAddProject?.(payload);
      notify("New project added.");
    }

    setProjectForm(EMPTY_PROJECT);
  };

  return (
    <div className="container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
        <div>
          <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
            CONTENT MANAGER
          </span>
          <h1 className="section-heading mb-2">
            Portfolio <span className="text-gradient-accent">Admin</span>
          </h1>
          <p className="page-subtitle mb-0">
            Update profile picture, resume file, identity, About Us stats, work experience, education, skills, and projects.
          </p>
        </div>

        <button
          type="button"
          className="btn-about-outline rounded-pill"
          onClick={handleLogout}
        >
          Lock Admin
        </button>
      </div>

      {statusMessage && (
        <div className="alert alert-info py-2 mb-4" role="alert">
          {statusMessage}
        </div>
      )}

      <div className="row g-4">
        {/* Profile Picture, Resume File, Identity & About Us Settings */}
        <div className="col-12">
          <div className="surface-card-elevated rounded-4">
            <div className="p-4">
              <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-1 mb-2">
                IDENTITY &amp; ABOUT US
              </span>
              <h2 className="section-heading mb-3">
                Profile Picture &amp; <span className="text-gradient-accent">About Section</span>
              </h2>

              <form onSubmit={handleProfileSubmit} className="row g-3">
                {/* Profile Picture Uploader & Live Preview */}
                <div className="col-12">
                  <div className="p-3 rounded-4 border border-secondary border-opacity-25 bg-black bg-opacity-50 d-flex flex-column flex-md-row align-items-center gap-4">
                    <div
                      className="rounded-circle overflow-hidden border border-2 border-info d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: "104px",
                        height: "104px",
                        background:
                          "linear-gradient(135deg, rgba(139,92,246,0.25), rgba(6,182,212,0.25))",
                      }}
                    >
                      {profileForm.avatarUrl ? (
                        <img
                          src={profileForm.avatarUrl}
                          alt={profileForm.name || "Profile preview"}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        <span className="fs-2 fw-bold text-info">
                          {(profileForm.name || "A").charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="flex-grow-1 w-100">
                      <label className="form-label text-light small fw-semibold mb-2">
                        Profile Picture (Upload Photo or Paste Image URL)
                      </label>
                      <div className="row g-2 align-items-center">
                        <div className="col-12 col-md-5">
                          <input
                            type="file"
                            accept="image/*"
                            className="form-control form-control-sm bg-black text-white border-secondary border-opacity-50"
                            onChange={handleAvatarUpload}
                          />
                        </div>
                        <div className="col-12 col-md-5">
                          <input
                            type="text"
                            className="form-control form-control-sm bg-black text-white border-secondary border-opacity-50"
                            placeholder="Or paste image URL (e.g. https://github.com/ashwinidhole28.png)"
                            value={profileForm.avatarUrl}
                            onChange={(e) =>
                              setProfileForm({ ...profileForm, avatarUrl: e.target.value })
                            }
                          />
                        </div>
                        <div className="col-12 col-md-2 d-grid">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger rounded-pill"
                            disabled={!profileForm.avatarUrl}
                            onClick={() => setProfileForm({ ...profileForm, avatarUrl: "" })}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="form-text text-secondary small mt-1">
                        Click <strong>Save Profile &amp; About Us</strong> below after choosing or changing your photo.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Resume File Uploader */}
                <div className="col-12">
                  <div className="p-3 rounded-4 border border-secondary border-opacity-25 bg-black bg-opacity-50">
                    <label className="form-label text-light small fw-semibold mb-2">
                      Uploaded Resume File from Laptop (PDF / DOC / DOCX)
                    </label>
                    <div className="d-flex flex-wrap align-items-center gap-3">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf"
                        className="form-control form-control-sm bg-black text-white border-secondary border-opacity-50"
                        style={{ maxWidth: "420px" }}
                        onChange={handleResumeUpload}
                      />
                      {profileForm.resumeFileName && (
                        <span className="badge rounded-pill text-bg-dark border border-info text-info px-3 py-2">
                          {profileForm.resumeFileName}
                        </span>
                      )}
                      {profileForm.resumeFileName && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger rounded-pill"
                          onClick={() =>
                            setProfileForm((prev) => ({
                              ...prev,
                              resumeFileName: "",
                              resumeMimeType: "",
                              resumeFileData: "",
                            }))
                          }
                        >
                          Clear Resume
                        </button>
                      )}
                    </div>
                    <div className="form-text text-secondary small mt-1">
                      Shown on the <strong>Uploaded Resume</strong> tab of the Resume page after saving.
                    </div>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <label className="form-label text-light small">Name</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  />
                </div>

                <div className="col-12 col-md-4">
                  <label className="form-label text-light small">Role</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.role}
                    onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                  />
                </div>

                <div className="col-12 col-md-4">
                  <label className="form-label text-light small">Location</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.location}
                    onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label text-light small">Email</label>
                  <input
                    type="email"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label text-light small">GitHub URL</label>
                  <input
                    type="url"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.githubUrl}
                    onChange={(e) => setProfileForm({ ...profileForm, githubUrl: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label text-light small">Hero Tagline</label>
                  <textarea
                    rows="2"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.tagline}
                    onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label text-light small">About Heading (Top Line)</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.aboutTitleTop}
                    onChange={(e) => setProfileForm({ ...profileForm, aboutTitleTop: e.target.value })}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label text-light small">About Heading (Highlighted)</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.aboutTitleHighlight}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, aboutTitleHighlight: e.target.value })
                    }
                  />
                </div>

                <div className="col-12">
                  <label className="form-label text-light small">About Bio</label>
                  <textarea
                    rows="3"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.aboutBio}
                    onChange={(e) => setProfileForm({ ...profileForm, aboutBio: e.target.value })}
                  />
                </div>

                {/* Editable Experience & Highlight Counters */}
                <div className="col-6 col-md-2">
                  <label className="form-label text-light small">Stat 1 Value</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="e.g. 2+ Yrs"
                    value={profileForm.stat1Value}
                    onChange={(e) => setProfileForm({ ...profileForm, stat1Value: e.target.value })}
                  />
                </div>
                <div className="col-6 col-md-2">
                  <label className="form-label text-light small">Stat 1 Label</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.stat1Label}
                    onChange={(e) => setProfileForm({ ...profileForm, stat1Label: e.target.value })}
                  />
                </div>

                <div className="col-6 col-md-2">
                  <label className="form-label text-light small">Stat 2 Value</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.stat2Value}
                    onChange={(e) => setProfileForm({ ...profileForm, stat2Value: e.target.value })}
                  />
                </div>
                <div className="col-6 col-md-2">
                  <label className="form-label text-light small">Stat 2 Label</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.stat2Label}
                    onChange={(e) => setProfileForm({ ...profileForm, stat2Label: e.target.value })}
                  />
                </div>

                <div className="col-6 col-md-2">
                  <label className="form-label text-light small">Stat 3 Value</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.stat3Value}
                    onChange={(e) => setProfileForm({ ...profileForm, stat3Value: e.target.value })}
                  />
                </div>
                <div className="col-6 col-md-2">
                  <label className="form-label text-light small">Stat 3 Label</label>
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={profileForm.stat3Label}
                    onChange={(e) => setProfileForm({ ...profileForm, stat3Label: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <button type="submit" className="btn-about-primary rounded-pill">
                    Save Profile &amp; About Us
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Experience Manager */}
        <div className="col-12 col-lg-6">
          <div className="surface-card-elevated rounded-4 h-100">
            <div className="p-4">
              <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-1 mb-2">
                CAREER TIMELINE
              </span>
              <h2 className="section-heading mb-3">
                Manage <span className="text-gradient-accent">Experience</span>
              </h2>

              <form onSubmit={handleExperienceSubmit} className="row g-2 mb-4">
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Role Title (e.g. Java Developer)"
                    value={expForm.title}
                    onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Company / Organization"
                    value={expForm.organization}
                    onChange={(e) => setExpForm({ ...expForm, organization: e.target.value })}
                  />
                </div>
                <div className="col-6">
                  <input
                    type="text"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Period (e.g. 2025 - Present)"
                    value={expForm.period}
                    onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                  />
                </div>
                <div className="col-6">
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Location (e.g. Mumbai, India)"
                    value={expForm.location}
                    onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <textarea
                    rows="2"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Highlights (one bullet point per line)"
                    value={expForm.highlightsText}
                    onChange={(e) => setExpForm({ ...expForm, highlightsText: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Tech Tags (comma separated: React, Java, SQL Server)"
                    value={expForm.tagsText}
                    onChange={(e) => setExpForm({ ...expForm, tagsText: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn-about-primary rounded-pill">
                    Add Experience
                  </button>
                </div>
              </form>

              <div className="list-group list-group-flush">
                {experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="list-group-item bg-transparent text-white border-secondary border-opacity-25 d-flex justify-content-between align-items-start gap-2 px-0"
                  >
                    <div>
                      <div className="fw-semibold">{exp.title}</div>
                      <div className="small text-info">
                        {exp.organization} · {exp.period}
                      </div>
                    </div>
                    {onDeleteExperience && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger rounded-pill"
                        onClick={() => {
                          onDeleteExperience(exp.id);
                          notify("Experience deleted.");
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education Manager */}
        <div className="col-12 col-lg-6">
          <div className="surface-card-elevated rounded-4 h-100">
            <div className="p-4">
              <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-1 mb-2">
                ACADEMIC BACKGROUND
              </span>
              <h2 className="section-heading mb-3">
                Manage <span className="text-gradient-accent">Education</span>
              </h2>

              <form onSubmit={handleEducationSubmit} className="row g-2 mb-4">
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Degree / Course"
                    value={eduForm.title}
                    onChange={(e) => setEduForm({ ...eduForm, title: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="College / University"
                    value={eduForm.organization}
                    onChange={(e) => setEduForm({ ...eduForm, organization: e.target.value })}
                  />
                </div>
                <div className="col-6">
                  <input
                    type="text"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Period (e.g. 2021 - 2024)"
                    value={eduForm.period}
                    onChange={(e) => setEduForm({ ...eduForm, period: e.target.value })}
                  />
                </div>
                <div className="col-6">
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="CGPA / Percentage (e.g. 8.5 CGPA)"
                    value={eduForm.score}
                    onChange={(e) => setEduForm({ ...eduForm, score: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <textarea
                    rows="2"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Key coursework or achievements"
                    value={eduForm.details}
                    onChange={(e) => setEduForm({ ...eduForm, details: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn-about-primary rounded-pill">
                    Add Education
                  </button>
                </div>
              </form>

              <div className="list-group list-group-flush">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="list-group-item bg-transparent text-white border-secondary border-opacity-25 d-flex justify-content-between align-items-start gap-2 px-0"
                  >
                    <div>
                      <div className="fw-semibold">{edu.title || edu.degree}</div>
                      <div className="small text-info">
                        {edu.organization || edu.institution} · {edu.period}
                      </div>
                    </div>
                    {onDeleteEducation && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger rounded-pill"
                        onClick={() => {
                          onDeleteEducation(edu.id);
                          notify("Education deleted.");
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Skills Manager */}
        <div className="col-12 col-lg-5">
          <div className="surface-card-elevated rounded-4 h-100">
            <div className="p-4">
              <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-1 mb-2">
                TECHNICAL STACK
              </span>
              <h2 className="section-heading mb-3">
                Manage <span className="text-gradient-accent">Skills</span>
              </h2>

              <form onSubmit={handleSkillSubmit} className="row g-2 mb-4">
                <div className="col-12">
                  <input
                    type="text"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Skill name (e.g. React, Java, SQL Server)"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                  />
                </div>
                <div className="col-6">
                  <select
                    className="form-select bg-black text-white border-secondary border-opacity-50"
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value)}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="col-6">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    value={skillPercentage}
                    onChange={(e) => setSkillPercentage(e.target.value)}
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn-about-primary rounded-pill w-100 justify-content-center">
                    Add Skill
                  </button>
                </div>
              </form>

              <div className="d-flex flex-wrap gap-2">
                {skills.map((skill) => {
                  const key = skill.id || skill.name;
                  return (
                    <span
                      key={key}
                      className="badge rounded-pill text-bg-dark border border-secondary px-3 py-2 d-inline-flex align-items-center gap-2"
                    >
                      <span>
                        {skill.name} ({skill.percentage}%)
                      </span>
                      {onDeleteSkill && (
                        <button
                          type="button"
                          className="btn-close btn-close-white"
                          style={{ width: "0.55rem", height: "0.55rem" }}
                          aria-label={`Remove ${skill.name}`}
                          onClick={() => {
                            onDeleteSkill(key);
                            notify(`Removed ${skill.name}.`);
                          }}
                        />
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Projects Manager */}
        <div className="col-12 col-lg-7">
          <div className="surface-card-elevated rounded-4 h-100">
            <div className="p-4">
              <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-1 mb-2">
                PORTFOLIO SHOWCASE
              </span>
              <h2 className="section-heading mb-3">
                {editingProjectId ? "Edit" : "Add"}{" "}
                <span className="text-gradient-accent">Project</span>
              </h2>

              <form onSubmit={handleProjectSubmit} className="row g-2 mb-4">
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    required
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Project Title"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <select
                    className="form-select bg-black text-white border-secondary border-opacity-50"
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                  >
                    <option value="Full-Stack">Full-Stack</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="AI / Tools">AI / Tools</option>
                  </select>
                </div>
                <div className="col-12">
                  <textarea
                    rows="2"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Project summary"
                    value={projectForm.summary}
                    onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <input
                    type="text"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Tech stack (comma separated: React, Node.js, SQL Server)"
                    value={projectForm.techStackText}
                    onChange={(e) => setProjectForm({ ...projectForm, techStackText: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="url"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="Live Demo URL (optional)"
                    value={projectForm.liveUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="url"
                    className="form-control bg-black text-white border-secondary border-opacity-50"
                    placeholder="GitHub Repo URL"
                    value={projectForm.repoUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, repoUrl: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control form-control-sm bg-black text-white border-secondary border-opacity-50"
                      onChange={handleProjectImageUpload}
                    />
                    <input
                      type="text"
                      className="form-control form-control-sm bg-black text-white border-secondary border-opacity-50"
                      placeholder="Or paste project image URL"
                      value={projectForm.imageUrl}
                      onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })}
                    />
                  </div>
                </div>
                <div className="col-12 d-flex align-items-center justify-content-between pt-1">
                  <div className="form-check">
                    <input
                      id="projectFeaturedCheck"
                      type="checkbox"
                      className="form-check-input"
                      checked={projectForm.featured}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, featured: e.target.checked })
                      }
                    />
                    <label htmlFor="projectFeaturedCheck" className="form-check-label text-light small">
                      Featured on Home
                    </label>
                  </div>

                  <div className="d-flex gap-2">
                    {editingProjectId && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary rounded-pill"
                        onClick={handleCancelEditProject}
                      >
                        Cancel
                      </button>
                    )}
                    <button type="submit" className="btn-about-primary rounded-pill">
                      {editingProjectId ? "Update Project" : "Add Project"}
                    </button>
                  </div>
                </div>
              </form>

              <div className="list-group list-group-flush">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="list-group-item bg-transparent text-white border-secondary border-opacity-25 d-flex justify-content-between align-items-start gap-2 px-0"
                  >
                    <div>
                      <div className="fw-semibold">
                        {proj.title}{" "}
                        <span className="badge rounded-pill text-bg-dark border border-info text-info ms-1">
                          {proj.category}
                        </span>
                      </div>
                      <div className="small text-secondary">{proj.summary}</div>
                    </div>
                    <div className="d-flex gap-2 flex-shrink-0">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-info rounded-pill"
                        onClick={() => handleEditProjectClick(proj)}
                      >
                        Edit
                      </button>
                      {onDeleteProject && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger rounded-pill"
                          onClick={() => {
                            onDeleteProject(proj.id);
                            notify("Project deleted.");
                          }}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
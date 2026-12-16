import React, { useEffect, useMemo, useState } from "react";

const SKILL_ICONS = {
  html: {
    color: "#E34F26",
    label: "HTML5",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M3 2h18l-1.6 18L12 22l-7.4-2L3 2zm14.5 5.5h-9l.2 2.2h8.6l-.6 6.8L12 18.2l-4.7-1.3-.3-3.6h2.2l.2 1.8 2.6.7 2.6-.7.3-3H6.7L6.1 5.5h11.6l-.2 2z" />
      </svg>
    ),
  },
  css: {
    color: "#1572B6",
    label: "CSS3",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M3 2h18l-1.6 18L12 22l-7.4-2L3 2zm14.4 5.6H6.6l.2 2.2h6.8l-.2 2.3H7.2l.2 2.2h5.8l-.2 2.4-2.4.7-2.4-.7-.2-1.8H5.8l.3 3.4L12 18.4l5.9-1.7.8-9.1z" />
      </svg>
    ),
  },
  bootstrap: {
    color: "#7952B3",
    label: "Bootstrap",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm4.5 4.5v9H13c2.1 0 3.4-1.1 3.4-2.7 0-1.2-.7-2.1-1.9-2.3.9-.3 1.5-1.1 1.5-2.1 0-1.4-1.1-2.1-3-2.1H8.5zm2.2 1.9h1.8c.9 0 1.4.4 1.4 1.1 0 .7-.5 1.1-1.4 1.1h-1.8V9.4zm0 4h2.1c1 0 1.6.5 1.6 1.2s-.6 1.2-1.6 1.2h-2.1v-2.4z" />
      </svg>
    ),
  },
  javascript: {
    color: "#F7DF1E",
    label: "JavaScript",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M3 3h18v18H3V3zm8.2 12.8c0 1.5-.9 2.4-2.4 2.4-1.1 0-1.9-.5-2.3-1.3l1.3-.8c.2.4.6.7 1 .7.5 0 .8-.3.8-.9V11h1.6v4.8zm6.8.1c0 1.4-1 2.3-2.6 2.3-1.3 0-2.2-.6-2.7-1.5l1.3-.8c.3.5.8.8 1.4.8.7 0 1.1-.3 1.1-.8 0-.5-.4-.8-1.3-1.1l-.5-.2c-1.3-.5-2-1.1-2-2.3 0-1.3 1-2.2 2.5-2.2 1.1 0 1.9.4 2.4 1.2l-1.2.8c-.3-.4-.7-.6-1.2-.6-.5 0-.9.3-.9.7 0 .5.3.7 1.2 1l.5.2c1.4.5 2.1 1.1 2.1 2.4z" />
      </svg>
    ),
  },
  react: {
    color: "#61DAFB",
    label: "React JS",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  express: {
    color: "#A3E635",
    label: "Express JS",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 17L20 7" />
        <path d="M4 7l8 5-8 5" />
        <path d="M13 17h7" />
      </svg>
    ),
  },
  node: {
    color: "#5FA04E",
    label: "Node JS",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5L20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5z" />
        <path d="M9.5 15V9l5 6V9" />
      </svg>
    ),
  },
  sql: {
    color: "#38BDF8",
    label: "SQL",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="2.8" />
        <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
        <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
      </svg>
    ),
  },
  java: {
    color: "#F89820",
    label: "Java",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 17h11a3 3 0 0 0 3-3v-3H5v3a3 3 0 0 0 0 3z" />
        <path d="M19 11h1.5a1.5 1.5 0 0 1 0 3H19" />
        <path d="M4 20h14" />
        <path d="M8.5 8c0-1.2 1.5-1.5 1.5-2.8M12.5 8c0-1.2 1.5-1.5 1.5-2.8" />
      </svg>
    ),
  },
};

function resolveSkillIcon(name = "") {
  const key = name.toLowerCase();
  if (key.includes("html")) return SKILL_ICONS.html;
  if (key.includes("css")) return SKILL_ICONS.css;
  if (key.includes("bootstrap")) return SKILL_ICONS.bootstrap;
  if (key.includes("javascript") || key === "js") return SKILL_ICONS.javascript;
  if (key.includes("react")) return SKILL_ICONS.react;
  if (key.includes("express")) return SKILL_ICONS.express;
  if (key.includes("node")) return SKILL_ICONS.node;
  if (key.includes("sql") || key.includes("mysql") || key.includes("database")) {
    return SKILL_ICONS.sql;
  }
  if (key.includes("java")) return SKILL_ICONS.java;
  return {
    color: "#22d3ee",
    label: name,
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  };
}

export default function SkillsSection({ skills = [] }) {
  const normalizedSkills = useMemo(() => {
    return skills.map((skill, idx) => ({
      id: skill.id || `${skill.name}-${idx}`,
      name: skill.name,
      level: skill.level || "Intermediate",
      percentage:
        typeof skill.percentage === "number"
          ? Math.min(100, Math.max(0, skill.percentage))
          : skill.level === "Advanced"
          ? 85
          : skill.level === "Beginner"
          ? 60
          : 75,
      iconMeta: resolveSkillIcon(skill.name),
    }));
  }, [skills]);

  const [selectedId, setSelectedId] = useState(
    normalizedSkills[0]?.id || null
  );

  useEffect(() => {
    if (!normalizedSkills.length) {
      setSelectedId(null);
      return;
    }
    const exists = normalizedSkills.some((s) => s.id === selectedId);
    if (!exists) {
      setSelectedId(normalizedSkills[0].id);
    }
  }, [normalizedSkills, selectedId]);

  const activeIndex = useMemo(() => {
    const idx = normalizedSkills.findIndex((s) => s.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [normalizedSkills, selectedId]);

  const activeSkill = normalizedSkills[activeIndex] || null;

  const total = normalizedSkills.length;
  const getAngleDeg = (index) => {
    if (total <= 1) return -45;
    return -90 + (index * 360) / total;
  };

  const activeAngleDeg = activeSkill ? getAngleDeg(activeIndex) : -45;

  const cx = 200;
  const cy = 200;
  const ringRadius = 135;
  const arrowTipRadius = 118;
  const labelRadius = 172;

  const rad = (activeAngleDeg * Math.PI) / 180;
  const tipX = cx + arrowTipRadius * Math.cos(rad);
  const tipY = cy + arrowTipRadius * Math.sin(rad);

  const labelX = cx + arrowTipRadius * 0.56 * Math.cos(rad);
  const labelY = cy + arrowTipRadius * 0.56 * Math.sin(rad);

  return (
    <section className="container my-5 py-4">
      <div className="mb-4">
        <span className="badge rounded-pill text-bg-dark border border-info text-info font-monospace px-3 py-2 mb-3">
          TECHNICAL STACK
        </span>

        <h2 className="section-heading mb-3">
          Click Any Skill{" "}
          <span className="text-gradient-accent">to Inspect</span>
        </h2>

        <p className="page-subtitle mb-0" style={{ maxWidth: "560px" }}>
          Select a skill node around the ring to point the arrow and view its
          proficiency percentage.
        </p>
      </div>

      {normalizedSkills.length === 0 ? (
        <div className="surface-card-elevated rounded-4 p-4 text-center page-subtitle">
          No skills added yet. Add skills from the Admin page.
        </div>
      ) : (
        <div className="row g-4 align-items-center">
          {/* Interactive Circular Dial */}
          <div className="col-12 col-lg-7 d-flex justify-content-center">
            <div
              className="position-relative d-flex align-items-center justify-content-center"
              style={{ width: "100%", maxWidth: "450px", aspectRatio: "1 / 1" }}
            >
              <svg
                viewBox="0 0 400 400"
                className="w-100 h-100 overflow-visible"
                role="img"
                aria-label="Interactive skill percentage dial"
              >
                <defs>
                  <marker
                    id="skillArrowHead"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="4"
                    orient="auto"
                  >
                    <path d="M 0 0 L 8 4 L 0 8 z" fill="#22d3ee" />
                  </marker>
                </defs>

                {/* Outer subtle glow ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={ringRadius + 10}
                  fill="rgba(34, 211, 238, 0.04)"
                  stroke="rgba(56, 189, 248, 0.25)"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />

                {/* Main dial circle */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={ringRadius}
                  fill="#080d1e"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                />

                {/* Inner reference ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={64}
                  fill="rgba(7, 9, 19, 0.9)"
                  stroke="rgba(139, 92, 246, 0.45)"
                  strokeWidth="1.5"
                />

                {/* Pointer arrow line from center toward selected skill */}
                {activeSkill && (
                  <g
                    style={{
                      transition: "all 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <line
                      x1={cx}
                      y1={cy}
                      x2={tipX}
                      y2={tipY}
                      stroke="#22d3ee"
                      strokeWidth="3"
                      strokeLinecap="round"
                      markerEnd="url(#skillArrowHead)"
                      style={{
                        transition: "all 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />

                    {/* Percentage badge along the arrow */}
                    <g
                      transform={`translate(${labelX}, ${labelY})`}
                      style={{
                        transition:
                          "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <rect
                        x="-24"
                        y="-13"
                        width="48"
                        height="26"
                        rx="13"
                        fill="#0d152d"
                        stroke="#22d3ee"
                        strokeWidth="1.5"
                      />
                      <text
                        x="0"
                        y="4"
                        textAnchor="middle"
                        fill="#22d3ee"
                        fontSize="12"
                        fontWeight="700"
                        fontFamily="monospace"
                      >
                        {activeSkill.percentage}%
                      </text>
                    </g>
                  </g>
                )}

                {/* Center hub with active skill icon */}
                <g transform={`translate(${cx}, ${cy})`}>
                  <circle
                    r="20"
                    fill="#0d152d"
                    stroke={activeSkill?.iconMeta?.color || "#22d3ee"}
                    strokeWidth="2"
                  />
                  {activeSkill && (
                    <g
                      transform="translate(-8, -8)"
                      style={{ color: activeSkill.iconMeta.color }}
                    >
                      {activeSkill.iconMeta.svg}
                    </g>
                  )}
                </g>

                {/* Clickable skill nodes arranged around the circle */}
                {normalizedSkills.map((skill, index) => {
                  const angleDeg = getAngleDeg(index);
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const x = cx + labelRadius * Math.cos(angleRad);
                  const y = cy + labelRadius * Math.sin(angleRad);
                  const isSelected = skill.id === activeSkill?.id;

                  return (
                    <g
                      key={skill.id}
                      transform={`translate(${x}, ${y})`}
                      onClick={() => setSelectedId(skill.id)}
                      style={{ cursor: "pointer" }}
                    >
                      <rect
                        x="-48"
                        y="-16"
                        width="96"
                        height="32"
                        rx="16"
                        fill={isSelected ? "#1e1b4b" : "#0d152d"}
                        stroke={
                          isSelected
                            ? skill.iconMeta.color
                            : "rgba(56, 189, 248, 0.28)"
                        }
                        strokeWidth={isSelected ? "2" : "1.2"}
                      />
                      <g
                        transform="translate(-40, -7)"
                        style={{ color: skill.iconMeta.color }}
                      >
                        {React.cloneElement(skill.iconMeta.svg, {
                          width: 14,
                          height: 14,
                        })}
                      </g>
                      <text
                        x="7"
                        y="4"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="10.5"
                        fontWeight={isSelected ? "700" : "500"}
                        fontFamily="monospace"
                      >
                        {skill.name.length > 8
                          ? `${skill.name.slice(0, 7)}…`
                          : skill.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Skill Readout + Quick Pill Selector */}
          <div className="col-12 col-lg-5">
            {activeSkill && (
              <div className="surface-card-elevated rounded-4">
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="timeline-tag-pill rounded-pill font-monospace">
                      {activeSkill.level}
                    </span>
                    <span className="fw-bold text-gradient-accent font-monospace fs-3 mb-0">
                      {activeSkill.percentage}%
                    </span>
                  </div>

                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span
                      style={{ color: activeSkill.iconMeta.color }}
                      className="d-inline-flex align-items-center"
                    >
                      {React.cloneElement(activeSkill.iconMeta.svg, {
                        width: 22,
                        height: 22,
                      })}
                    </span>
                    <h3 className="h4 fw-bold text-white mb-0">
                      {activeSkill.name}
                    </h3>
                  </div>

                  <div
                    className="progress bg-black mb-3"
                    style={{ height: "10px" }}
                  >
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{
                        width: `${activeSkill.percentage}%`,
                        background:
                          "linear-gradient(90deg, #06b6d4 0%, #4f46e5 55%, #8b5cf6 100%)",
                        transition: "width 0.45s ease",
                      }}
                      aria-valuenow={activeSkill.percentage}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>

                  <p className="page-subtitle mb-3">
                    Click any skill pill below or on the dial ring to rotate the
                    arrow.
                  </p>

                  <div className="d-flex flex-wrap gap-2">
                    {normalizedSkills.map((skill) => {
                      const isSelected = skill.id === activeSkill.id;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => setSelectedId(skill.id)}
                          className={`${
                            isSelected
                              ? "btn-about-primary"
                              : "btn-about-secondary"
                          } d-inline-flex align-items-center gap-2`}
                        >
                          <span
                            style={{ color: skill.iconMeta.color }}
                            className="d-inline-flex align-items-center"
                          >
                            {React.cloneElement(skill.iconMeta.svg, {
                              width: 15,
                              height: 15,
                            })}
                          </span>
                          <span>{skill.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
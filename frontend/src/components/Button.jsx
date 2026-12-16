import React from "react";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  onClick,
  disabled = false,
}) {
  const variantMap = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    "outline-light": "btn-outline-light",
    "outline-danger": "btn-outline-danger",
    ghost: "btn-outline-secondary text-light",
    danger: "btn-danger",
  };

  const sizeMap = {
    sm: "btn-sm",
    md: "",
    lg: "btn-lg",
  };

  const btnVariant = variantMap[variant] || `btn-${variant}`;
  const btnSize = sizeMap[size] || "";

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn ${btnVariant} ${btnSize} fw-medium ${className}`.trim()}
    >
      {children}
    </button>
  );
}
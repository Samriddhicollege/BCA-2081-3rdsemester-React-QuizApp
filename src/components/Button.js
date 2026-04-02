import React from "react";

const Button = ({ onClick, children, className = "", variant = "primary" }) => {
  const getVariantClass = () => {
    switch (variant) {
      case "primary":
        return "btn-primary";
      case "secondary":
        return "btn-secondary";
      case "danger":
        return "btn-danger";
      case "outline":
        return "btn-outline";
      default:
        return "btn-primary";
    }
  };

  return (
    <button onClick={onClick} className={`reusable-btn ${getVariantClass()} ${className}`}>
      {children}
    </button>
  );
};

export default Button;

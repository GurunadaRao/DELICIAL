import React from "react";

const IconButton = ({
  icon: Icon,
  onClick,
  variant = "standard", // 'standard', 'filled', 'tonal', 'outlined'
  disabled = false,
  className = "",
  title,
}) => {
  void Icon;

  const baseStyles =
    "relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 overflow-hidden group";

  const variants = {
    standard: "text-on-surface-variant hover:bg-on-surface-variant/8",
    filled: "bg-primary text-on-primary hover:bg-primary/92 shadow-1",
    tonal:
      "bg-secondary-container text-on-secondary-container hover:bg-secondary-container/92",
    outlined:
      "border border-outline text-on-surface-variant hover:bg-on-surface-variant/8",
  };

  const stateLayer =
    "absolute inset-0 bg-current opacity-0 group-hover:opacity-[0.08] group-active:opacity-[0.12] transition-opacity";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`${baseStyles} ${variants[variant]} ${disabled ? "opacity-38 grayscale cursor-not-allowed" : ""} ${className}`}
    >
      <div className={stateLayer} />
      <Icon size={24} className="relative z-10" />
    </button>
  );
};

export default IconButton;

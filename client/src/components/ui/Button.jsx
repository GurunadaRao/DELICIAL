import React from "react";

const Button = ({
  children,
  variant = "filled",
  className = "",
  iconPrefix: Icon,
  iconSuffix: SuffixIcon,
  ...props
}) => {
  const baseStyles =
    "relative h-14 px-6 rounded-full font-semibold transition-all duration-200 overflow-hidden group flex items-center justify-center gap-2 touch-manipulation min-w-[120px] disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    filled:
      "bg-primary text-on-primary hover:shadow-1 active:shadow-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
    outlined:
      "border border-outline text-primary hover:bg-primary/5 active:bg-primary/10 focus:ring-2 focus:ring-primary focus:ring-offset-2",
    text: "text-primary hover:bg-primary/5 active:bg-primary/10",
    tonal: "bg-primary-container text-on-primary-container hover:shadow-1",
  };

  const stateLayer =
    "absolute inset-0 bg-current opacity-0 group-hover:opacity-[0.08] group-active:opacity-[0.12] transition-opacity";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <div className={stateLayer} aria-hidden="true" />
      {Icon && <Icon size={20} />}
      <span className="relative z-10">{children}</span>
      {SuffixIcon && <SuffixIcon size={20} />}
    </button>
  );
};

export default Button;

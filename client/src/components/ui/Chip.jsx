import React from 'react';

const Chip = ({ 
  label, 
  icon: Icon, 
  selected, 
  onClick, 
  variant = 'filter', // 'filter', 'input', 'assist'
  className = '' 
}) => {
  const baseStyles = "inline-flex items-center gap-2 px-3 h-8 rounded-sm text-sm font-medium transition-all duration-200 cursor-pointer select-none border";
  
  const variants = {
    filter: selected 
      ? "bg-secondary-container text-on-secondary-container border-secondary-container shadow-1" 
      : "bg-surface text-on-surface-variant border-outline hover:bg-surface-variant/50",
    input: "bg-surface-variant text-on-surface-variant border-outline",
    assist: "bg-surface text-on-surface border-outline shadow-1 hover:shadow-2"
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={18} className={selected ? "text-primary" : "text-on-surface-variant"} />}
      <span>{label}</span>
      {selected && variant === 'filter' && (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M20 6L9 17L4 12" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </button>
  );
};

export default Chip;

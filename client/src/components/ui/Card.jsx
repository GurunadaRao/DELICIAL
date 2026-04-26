import React from 'react';

const Card = ({ children, variant = 'elevated', className = '', ...props }) => {
  const variants = {
    elevated: "bg-surface shadow-1 hover:shadow-2",
    filled: "bg-surface-container",
    outlined: "border border-outline-variant bg-surface"
  };

  return (
    <div 
      className={`rounded-md p-4 transition-all duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

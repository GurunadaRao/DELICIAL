import React from "react";

const TextField = ({ label, error, icon: Icon, className = "", ...props }) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className="relative group">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors z-10 pointer-events-none">
            <Icon size={20} />
          </div>
        )}
        <input
          id={props.id || label}
          className={`peer h-16 w-full rounded-[50px] border border-outline bg-surface ${Icon ? "pl-12" : "px-4"} pt-6 pb-2 text-on-surface outline-none transition-all placeholder:transparent focus:border-primary focus:border-2 ${error ? "border-error" : ""}`}
          placeholder=" "
          {...props}
        />
        <label
          htmlFor={props.id || label}
          className={`pointer-events-none absolute ${Icon ? "left-12" : "left-4"} top-1/2 -translate-y-1/2 text-on-surface-variant transition-all peer-placeholder-shown:text-base peer-focus:text-xs peer-focus:-translate-y-4 peer-focus:text-primary peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:-translate-y-4`}
        >
          {label}
        </label>
      </div>
      {error && <p className="text-xs text-error px-4 font-medium">{error}</p>}
    </div>
  );
};

export default TextField;

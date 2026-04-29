import React from "react";

const TextArea = ({ label, error, className = "", ...props }) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className="relative group">
        <textarea
          id={props.id || label}
          className={`peer w-full min-h-[120px] rounded-[50px] border border-outline bg-surface px-4 pt-8 pb-2 text-on-surface outline-none transition-all placeholder:transparent focus:border-primary focus:border-2 ${error ? "border-error" : ""}`}
          placeholder=" "
          {...props}
        />
        <label
          htmlFor={props.id || label}
          className={`pointer-events-none absolute left-4 top-5 text-on-surface-variant transition-all peer-placeholder-shown:text-base peer-placeholder-shown:translate-y-0 peer-focus:text-xs peer-focus:-translate-y-3 peer-focus:text-primary peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:-translate-y-3`}
        >
          {label}
        </label>
      </div>
      {error && <p className="text-xs text-error px-4 font-medium">{error}</p>}
    </div>
  );
};

export default TextArea;

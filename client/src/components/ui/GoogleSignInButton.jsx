import React from "react";

function GoogleSignInButton({ onClick, label = "Sign in with Google", disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group flex h-14 w-full items-center justify-between rounded-full border border-stone-300 bg-stone-900 px-2 py-1 transition-all duration-300 hover:bg-stone-50 hover:shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white transition-colors duration-300 group-hover:bg-stone-200">
        <img
          src="https://user-images.githubusercontent.com/194400/70987158-4069c900-20b7-11ea-892e-8a2e1166b6b7.png"
          alt="Google Logo"
          className="h-6 w-6 object-contain"
        />
      </div>

      <p className="flex-1 text-center text-[20px] font-medium text-white transition-colors duration-300 group-hover:text-stone-900">
        {disabled ? "Connecting..." : label}
      </p>

      <div className="w-10" aria-hidden="true" />
    </button>
  );
}

export default GoogleSignInButton;

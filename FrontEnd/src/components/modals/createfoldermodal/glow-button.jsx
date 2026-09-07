import React from "react";

export const GlowButton = ({ children, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-medium text-white bg-slate-900 border border-slate-700 hover:border-slate-500 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition duration-200 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
};

export const ChevronIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

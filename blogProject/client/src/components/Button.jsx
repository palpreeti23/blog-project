import React from "react";

function Button({
  children,
  type,
  onClick,
  className = "",
  bgColor = "bg-brand-600 hover:bg-brand-700",
  textColor = "text-white",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-lg my-3 py-2.5 px-4 w-full text-sm font-semibold tracking-wide cursor-pointer transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${bgColor} ${className} ${textColor}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;

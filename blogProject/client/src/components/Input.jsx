import React from "react";
import { useId, forwardRef } from "react";

function Input(
  { label, labelClassName = "", type, className = "", ...props },
  ref
) {
  const id = useId();
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className={`block text-left text-sm font-medium text-slate-700 mt-2 mb-1 ${labelClassName}`}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        className={`w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 mb-5 mt-1 text-slate-800 text-base placeholder:text-slate-400 shadow-sm shadow-slate-900/5 transition outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 ${className}`}
        {...props}
        id={id}
        ref={ref}
      />
    </div>
  );
}

export default forwardRef(Input);

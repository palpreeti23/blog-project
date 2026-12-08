import React from "react";

/** The violet title band at the top of inner pages. */
function PageBanner({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden bg-brand-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-brand-700),transparent_60%)] opacity-70"></div>
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl"></div>
      <div className="page-container relative py-14 md:py-16">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">{eyebrow}</p>
        )}
        <h1 className="font-display text-white text-4xl md:text-5xl font-semibold tracking-tight mt-3">
          {title}
        </h1>
        {subtitle && <p className="text-brand-100/75 text-lg mt-3 max-w-xl">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export default PageBanner;

import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { FaFeatherAlt } from "react-icons/fa";
import useCategories from "../../hooks/useCategories";

function Footer() {
  const { categories } = useCategories();

  return (
    <footer className="relative w-full h-auto mt-16 overflow-hidden bg-brand-950 text-brand-100/60 flex justify-center items-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--color-brand-800),transparent_55%)] opacity-60"></div>
      <div className="page-container relative flex flex-col flex-wrap pt-16 pb-8">
        <div className="flex justify-between md:gap-16 gap-10 flex-wrap pb-12 border-b border-white/10">
          <div className="flex flex-col">
            <Link
              to="/"
              aria-label="Blog home"
              className="group w-fit font-display text-white text-2xl font-semibold tracking-tight flex items-center"
            >
              <span>
                <FaFeatherAlt
                  size={30}
                  className="text-white bg-linear-to-br from-brand-400 to-brand-700 p-1.5 rounded-lg mr-2 transition-transform duration-300 group-hover:-rotate-12"
                />
              </span>
              <span> Blog</span>
            </Link>
            <p className="w-64 text-left text-sm leading-relaxed mt-4">
              A platform for writers and readers to share ideas, stories and
              knowledge.
            </p>
            <ul className="mt-6 text-left flex gap-3">
              <li>
                <Link to={"https://github.com/palpreeti23"} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 text-brand-100 hover:bg-brand-500 hover:text-white hover:ring-brand-500 transition-colors">
                  <FaGithub />
                </Link>
              </li>
              <li>
                <Link to={"https://www.linkedin.com/in/preeti-pal-955409236/"} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 text-brand-100 hover:bg-brand-500 hover:text-white hover:ring-brand-500 transition-colors">
                  <FaLinkedin />
                </Link>
              </li>
              <li>
                <Link to={"https://x.com/Palpreeti05"} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 text-brand-100 hover:bg-brand-500 hover:text-white hover:ring-brand-500 transition-colors">
                  <FaXTwitter />
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <p className="text-white text-xs font-semibold uppercase tracking-[0.18em]">QUICK LINKS</p>
            <ul className="mt-5 text-left text-sm space-y-3">
              <li>
                <Link to={"/"} className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to={"/about"} className="hover:text-white transition-colors">About</Link>
              </li>
              <li>
                <Link to={"/all-posts"} className="hover:text-white transition-colors">Blogs</Link>
              </li>
              <li>
                <Link to={"/category"} className="hover:text-white transition-colors">Categories</Link>
              </li>
              <li>
                <Link to={"/you"} className="hover:text-white transition-colors">Profile</Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <p className="text-white text-xs font-semibold uppercase tracking-[0.18em]">Categories</p>
            <ul className="mt-5 text-left text-sm space-y-3">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.$id}>
                  <Link
                    to={`/all-posts?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <p className="text-white text-xs font-semibold uppercase tracking-[0.18em]">For Writers</p>
            <ul className="mt-5 text-left text-sm space-y-3">
              <li className="hover:text-white transition-colors cursor-default">Write for us</li>
              <li className="hover:text-white transition-colors cursor-default">Writer guidelines</li>
              <li className="hover:text-white transition-colors cursor-default">Help center</li>
              <li className="hover:text-white transition-colors cursor-default">Terms of use</li>
            </ul>
          </div>
        </div>
        <div className="text-brand-100/40 text-sm text-center mx-auto pt-8">
          <p>&copy; 2025 All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import CategoryIcon from "../components/CategoryIcon";
import PageBanner from "../components/PageBanner";
import useCategories from "../hooks/useCategories";

function Category() {
  const { categories, loading, error } = useCategories();
  const totalPosts = categories.reduce((sum, cat) => sum + cat.postCount, 0);

  return (
    <div className="w-full flex flex-col">
      <PageBanner
        eyebrow="Explore"
        title="All Categories"
        subtitle="Explore all our blogs by your favourite topics"
      >
        {!loading && !error && (
          <div className="mt-8 flex gap-8 text-sm text-brand-100/70">
            <p>
              <span className="block font-display text-3xl font-semibold text-white tabular-nums">{categories.length}</span>
              Topics
            </p>
            <p>
              <span className="block font-display text-3xl font-semibold text-white tabular-nums">{totalPosts}</span>
              Published blogs
            </p>
          </div>
        )}
      </PageBanner>

      <div className="page-container py-14">
        {error && (
          <p className="py-14 text-center text-slate-500 border border-dashed border-slate-300 rounded-2xl bg-white">
            Could not load categories. Please try again.
          </p>
        )}

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading &&
            Array.from({ length: 8 }, (_, i) => (
              <li key={i} className="aspect-4/5 rounded-3xl bg-slate-200/70 animate-pulse"></li>
            ))}

          {categories.map((cat) => (
            <li key={cat.$id} className="group">
              <Link
                to={`/all-posts?category=${encodeURIComponent(cat.name)}`}
                className="relative block aspect-4/5 overflow-hidden rounded-3xl bg-brand-950 shadow-sm ring-1 ring-slate-900/5 transition-shadow duration-300 hover:shadow-2xl hover:shadow-brand-900/25"
              >
                {cat.image && (
                  <img
                    src={cat.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-brand-950 from-15% via-brand-950/70 via-45% to-brand-950/10"></div>

                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span
                    style={{ color: cat.color }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-lg shadow-lg"
                  >
                    <CategoryIcon icon={cat.icon} />
                  </span>
                  <span className="rounded-full bg-brand-950/55 px-3 py-1 text-xs font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur-md">
                    {cat.postCount} {cat.postCount === 1 ? "Blog" : "Blogs"}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h2 className="font-display text-2xl font-semibold text-white">{cat.name}</h2>
                  {cat.description && (
                    <p className="mt-2 text-sm leading-relaxed text-white/75 line-clamp-2">{cat.description}</p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Read stories
                    <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Category;

import React, { useEffect, useState } from "react";
import { CoverImage, PostCard } from "../components";
import appwriteService from "../services/post";
import { setPosts } from "../store/PostSlice";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowRight } from "react-icons/fa";
import CategoryIcon from "../components/CategoryIcon";
import useCategories from "../hooks/useCategories";

import { Link, useNavigate } from "react-router-dom";

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts } = useSelector((state) => state.post);
  const authStatus = useSelector((state) => state.auth.status);

  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearch, setRecentSearch] = useState([]);
  const [FilteredPost, setFilteredPost] = useState([]);

  useEffect(() => {
    if (!authStatus) return;
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        dispatch(setPosts(posts.documents));
        setFilteredPost(posts.documents);
      }
    });
  }, [dispatch]);

  const { categories, loading: categoriesLoading } = useCategories();

  const featuredPost = FilteredPost[7];


  return (
    <div className="w-full flex flex-col">
      {/* Featured Post */}
      <div className="w-full h-auto">
        {featuredPost && <CoverImage {...featuredPost} />}
      </div>

      {/* Main Content */}
      <div className="w-full h-auto bg-slate-50 pt-20 md:pt-24 pb-4">
        {/* Browse by Categories */}
        <section className="page-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                Topics
              </p>
              <h2 className="font-display text-slate-900 font-semibold text-3xl md:text-4xl tracking-tight mt-2">
                Browse by Categories
              </h2>
            </div>
            <p className="text-slate-500 md:max-w-sm md:text-right">
              Find stories on the subjects you care about most.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {categoriesLoading &&
              Array.from({ length: 8 }, (_, i) => (
                <li key={i} className="h-[5.5rem] rounded-2xl bg-white ring-1 ring-slate-200 animate-pulse"></li>
              ))}

            {categories.map((cat) => (
              <li key={cat.$id}>
                <Link
                  to={`/all-posts?category=${encodeURIComponent(cat.name)}`}
                  style={{ "--accent": cat.color }}
                  className="group relative h-full flex items-center gap-4 overflow-hidden rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:ring-brand-300 hover:shadow-xl hover:shadow-brand-900/10"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl text-(--accent) bg-[color-mix(in_srgb,var(--accent)_12%,white)] ring-1 ring-inset ring-[color-mix(in_srgb,var(--accent)_20%,transparent)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <CategoryIcon icon={cat.icon} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {cat.postCount} {cat.postCount === 1 ? "Blog" : "Blogs"}
                    </p>
                  </div>

                  <FaArrowRight className="shrink-0 text-sm text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand-600" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Latest Blogs */}
        <section className="page-container mt-24">
          <div className="flex justify-between items-end gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                Fresh reads
              </p>
              <h2 className="font-display text-slate-900 font-semibold text-3xl md:text-4xl tracking-tight mt-2">
                Latest Blogs
              </h2>
            </div>

            <Link
              to="/all-posts"
              className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-brand-700 ring-1 ring-brand-200 hover:bg-brand-600 hover:text-white hover:ring-brand-600 transition-colors"
            >
              View all
              <FaArrowRight className="text-xs transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {FilteredPost.length === 0 && <p className="col-span-full text-center text-slate-500 py-14 border border-dashed border-slate-300 rounded-2xl bg-white">No Posts Yet....</p>}

            {FilteredPost.slice(0, 4).map((post) => (
              <li key={post.$id} className="h-full">
                <PostCard {...post} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default Home;

import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  FaChartLine,
  FaPen,
  FaPlus,
  FaRegComment,
  FaRegEye,
  FaRegFileAlt,
  FaRegHeart,
  FaRegThumbsDown,
} from "react-icons/fa";
import appwriteService from "../services/post";
import commentService from "../services/comment";
import { setPosts } from "../store/PostSlice";
import LogoutBtn from "./Header/LogoutBtn";
import CategoryIcon from "./CategoryIcon";
import useCategories from "../hooks/useCategories";

const authorTitles = {
  Technology: "Tech Enthusiast",
  Travel: "Travel Enthusiast",
  Food: "Food Lover",
  Business: "Business Mind",
  Lifestyle: "Lifestyle Writer",
  Health: "Health Enthusiast",
  Music: "Music Lover",
  Design: "Creative Designer",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function initials(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function MyPost() {
  const userData = useSelector((state) => state.auth.userData);
  const { posts } = useSelector((state) => state.post);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState("all");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { categories } = useCategories();

  const authorPosts = useMemo(
    () => posts.filter((post) => post.userId === userData.$id),
    [posts, userData.$id],
  );
  // Refetch the counters only when the set of posts changes, not on every render.
  const postIds = authorPosts.map((post) => post.$id).join(",");

  useEffect(() => {
    if (!userData) return;
    appwriteService
      .getPosts([])
      .then((res) => {
        if (res) dispatch(setPosts(res.documents));
      })
      .finally(() => setLoading(false));
  }, [userData, dispatch]);

  useEffect(() => {
    if (!postIds) return;
    let active = true;
    Promise.all(
      postIds.split(",").map(async (postId) => {
        const [comments, likes, dislikes] = await Promise.all([
          commentService.getComments(postId),
          commentService.likeCount({ postId, type: "like" }),
          commentService.likeCount({ postId, type: "dislike" }),
        ]);
        return [postId, { comments: comments?.documents?.length || 0, likes, dislikes }];
      }),
    ).then((rows) => active && setStats(Object.fromEntries(rows)));
    return () => {
      active = false;
    };
  }, [postIds]);

  const totals = Object.values(stats).reduce(
    (sum, s) => ({ likes: sum.likes + s.likes, comments: sum.comments + s.comments }),
    { likes: 0, comments: 0 },
  );

  // Which topics this author writes about, most-used first.
  const topics = useMemo(() => {
    const counts = {};
    for (const post of authorPosts) counts[post.category] = (counts[post.category] || 0) + 1;
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count, category: categories.find((c) => c.name === name) }))
      .sort((a, b) => b.count - a.count);
  }, [authorPosts, categories]);

  const topCategory = topics[0]?.name;
  const authorRole = topCategory ? authorTitles[topCategory] || `${topCategory} Writer` : "Writer";
  const drafts = authorPosts.filter((post) => post.status !== "active").length;
  const visiblePosts = authorPosts.filter((post) =>
    filter === "all" ? true : filter === "published" ? post.status === "active" : post.status !== "active",
  );

  if (loading) {
    return (
      <p className="py-24 text-center text-sm font-medium tracking-wide text-slate-400 animate-pulse">
        Loading...
      </p>
    );
  }

  const statCards = [
    { label: "Blogs", value: authorPosts.length, icon: <FaRegFileAlt />, tint: "bg-brand-50 text-brand-600" },
    { label: "Likes", value: totals.likes, icon: <FaRegHeart />, tint: "bg-rose-50 text-rose-600" },
    { label: "Comments", value: totals.comments, icon: <FaRegComment />, tint: "bg-sky-50 text-sky-600" },
    { label: "Drafts", value: drafts, icon: <FaPen />, tint: "bg-amber-50 text-amber-600" },
  ];

  return (
    <div className="w-full min-h-screen flex flex-col text-slate-900 bg-slate-50">
      {/* Cover */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-brand-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-brand-600),transparent_60%)] opacity-80"></div>
        <div className="absolute -bottom-20 left-1/4 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[22px_22px]"></div>
      </div>

      <div className="page-container relative -mt-20 md:-mt-24 pb-16">
        {/* Profile card */}
        <section className="rounded-3xl bg-white p-6 md:p-8 ring-1 ring-slate-200 shadow-xl shadow-brand-950/5">
          <div className="flex flex-col md:flex-row md:items-end gap-6">
            <div className="flex h-24 w-24 md:h-28 md:w-28 shrink-0 items-center justify-center rounded-3xl bg-linear-to-br from-brand-400 to-brand-700 font-display text-4xl font-semibold text-white shadow-lg shadow-brand-900/30 ring-4 ring-white">
              {initials(userData.name) || "?"}
            </div>

            <div className="flex-1 min-w-0">
              <span className="inline-flex rounded-full bg-brand-50 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-700 ring-1 ring-inset ring-brand-200">
                {authorRole}
              </span>
              <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-2">
                Hello, {userData.name}!
              </h1>
              <p className="text-slate-500 mt-1 truncate">
                {userData.email}
                {userData.$createdAt && (
                  <span className="text-slate-400"> · Member since {formatDate(userData.$createdAt)}</span>
                )}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate("/you/create-post")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-900/20 transition-colors cursor-pointer"
              >
                <FaPlus className="text-xs" /> Create New Post
              </button>
              <LogoutBtn className="px-5 py-2.5 bg-white ring-1 ring-inset ring-slate-200 hover:bg-red-50 hover:ring-red-200 cursor-pointer" />
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed mt-6 max-w-2xl">
            Write boldly, publish beautifully, and build your corner of the internet.
          </p>
        </section>

        {/* Stats */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {statCards.map((card) => (
            <li key={card.label} className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg ${card.tint}`}>
                {card.icon}
              </span>
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums leading-none">{card.value}</p>
                <p className="text-sm text-slate-500 mt-1">{card.label}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid lg:grid-cols-3 gap-6 mt-10">
          {/* Posts */}
          <section className="lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">Your Posts</h2>
              <div className="flex rounded-xl bg-slate-100 p-1 text-sm font-medium">
                {[
                  ["all", "All"],
                  ["published", "Published"],
                  ["drafts", "Drafts"],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                      filter === key ? "bg-white text-brand-700 shadow-sm" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {visiblePosts.length === 0 ? (
              <div className="mt-6 flex flex-col items-center py-14 text-center border border-dashed border-slate-300 rounded-2xl bg-white">
                <p className="text-slate-500">No posts yet..</p>
                <button
                  onClick={() => navigate("/you/create-post")}
                  className="mt-4 text-sm font-semibold text-brand-600 hover:text-brand-700 cursor-pointer"
                >
                  Write your first post →
                </button>
              </div>
            ) : (
              <ul className="mt-6 flex flex-col gap-4">
                {visiblePosts.map((post) => {
                  const s = stats[post.$id];
                  return (
                    <li
                      key={post.$id}
                      className="group flex flex-col sm:flex-row gap-5 rounded-2xl bg-white p-3 ring-1 ring-slate-200 transition-all duration-300 hover:ring-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
                    >
                      <Link to={`/post/${post.$id}`} className="block shrink-0 overflow-hidden rounded-xl">
                        <img
                          className="h-44 sm:h-32 w-full sm:w-48 object-cover transition-transform duration-500 group-hover:scale-105"
                          src={post.featuredImage ? appwriteService.getFilePreview(post.featuredImage) : null}
                          alt="postimage"
                        />
                      </Link>

                      <div className="flex flex-1 min-w-0 flex-col justify-center gap-2 px-2 sm:px-0 sm:pr-3 pb-2 sm:pb-0">
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          <span className="uppercase tracking-wider text-brand-600">{post.category}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 ring-1 ring-inset ${
                              post.status === "active"
                                ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                                : "bg-amber-50 text-amber-700 ring-amber-200"
                            }`}
                          >
                            {post.status === "active" ? "Published" : "Draft"}
                          </span>
                        </div>
                        <Link to={`/post/${post.$id}`}>
                          <h3 className="font-display font-semibold text-lg md:text-xl text-slate-900 line-clamp-1 group-hover:text-brand-700 transition-colors">
                            {post.title}
                          </h3>
                        </Link>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
                          <span className="text-slate-400">{formatDate(post.$createdAt)}</span>
                          <span className="flex items-center gap-1.5">
                            <FaRegHeart /> {s?.likes ?? 0}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FaRegThumbsDown /> {s?.dislikes ?? 0}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FaRegComment /> {s?.comments ?? 0}
                          </span>
                          <span className="ml-auto flex gap-1">
                            <Link
                              to={`/post/${post.$id}`}
                              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                            >
                              <FaRegEye /> View
                            </Link>
                            <Link
                              to={`/edit-post/${post.$id}`}
                              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-brand-700 hover:bg-brand-50 transition-colors"
                            >
                              <FaPen className="text-xs" /> Edit
                            </Link>
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6 lg:pt-14">
            <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
              <h2 className="flex items-center gap-2 font-semibold text-slate-900">
                <FaChartLine className="text-brand-600" /> Writing focus
              </h2>
              {topics.length === 0 ? (
                <p className="text-sm text-slate-500 mt-4">Your topics will show up here once you publish.</p>
              ) : (
                <ul className="mt-5 space-y-4">
                  {topics.map((topic) => (
                    <li key={topic.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-medium text-slate-700">
                          <span style={{ color: topic.category?.color }}>
                            <CategoryIcon icon={topic.category?.icon} />
                          </span>
                          {topic.name}
                        </span>
                        <span className="text-slate-400 tabular-nums">{topic.count}</span>
                      </div>
                      <div className="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-brand-500"
                          style={{
                            width: `${(topic.count / authorPosts.length) * 100}%`,
                            backgroundColor: topic.category?.color,
                          }}
                        ></div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="relative overflow-hidden rounded-2xl bg-brand-950 p-6 text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/30 blur-2xl"></div>
              <h2 className="relative font-display text-xl font-semibold">Got a new idea?</h2>
              <p className="relative mt-2 text-sm text-brand-100/75">
                Turn it into a story while it is fresh. Your readers are waiting.
              </p>
              <button
                onClick={() => navigate("/you/create-post")}
                className="relative mt-5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors cursor-pointer"
              >
                Start writing
              </button>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default MyPost;

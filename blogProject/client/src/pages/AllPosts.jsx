import React, { useEffect } from "react";
import appwriteService from "../services/post";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "../store/PostSlice";
import { useSearchParams } from "react-router-dom";
import MainPostCard from "../components/MainPostCard";
import PageBanner from "../components/PageBanner";
import useCategories from "../hooks/useCategories";

function AllPosts() {
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.post);
  const authStatus = useSelector((state) => state.auth.status);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "All";
  const searchQuery = searchParams.get("search") || "";

  const filteredPost = posts.filter((post) => {
    const matchCategory =
      selectedCategory === "All" ||
      post.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchSearch =
      searchQuery === "" ||
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchCategory && matchSearch;
  });

  useEffect(() => {
    if (!authStatus) return;
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        dispatch(setPosts(posts.documents));
      }
    });
  }, [dispatch]);

  const { categories } = useCategories();
  const category = ["All", ...categories.map((cat) => cat.name)];

  return (
    <div className="w-full flex flex-col">
      <PageBanner
        eyebrow="The journal"
        title={searchQuery ? `Results for "${searchQuery}"` : "All Blogs"}
        subtitle="Explore our collection of insightful articles"
      />

      <div className="page-container py-12">
        <ul className="flex justify-start gap-2 mb-10 flex-wrap">
          {category.map((cat, i) => (
            <li key={i}>
              <button
                onClick={() =>
                  setSearchParams(cat === "All" ? {} : { category: cat })
                }
                className={`${selectedCategory === cat ? "bg-brand-600 text-white ring-brand-600 shadow-md shadow-brand-900/20" : "bg-white text-slate-600 ring-slate-200 hover:ring-brand-300 hover:text-brand-700"} ring-1 ring-inset px-4 py-2 text-sm font-medium rounded-full transition-all cursor-pointer`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
        {filteredPost.length === 0 && (
          <p className="py-14 text-center text-slate-500 border border-dashed border-slate-300 rounded-2xl bg-white">
            No blogs found{selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}.
          </p>
        )}
        <ul className="flex flex-col gap-5">
          {filteredPost?.map((post) => (
            <li key={post.$id}>
              <MainPostCard {...post} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AllPosts;

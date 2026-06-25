import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/post";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "../store/PostSlice";
import { Container, PostCard } from "../components";
import { NavLink, useSearchParams } from "react-router-dom";
import MainPostCard from "../components/MainPostCard";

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

  const category = ["All", ...new Set(posts.map((post) => post.category))];

  return (
    <div className="w-full mt-5 flex flex-col">
      <h2 className="text-black text-2xl font-semibold mx-18">All Blogs</h2>
      <p className="mx-18 mb-2">
        Explore our collection of insightfull articles
      </p>
      <ul className="flex justify-start md:gap-10 gap-2 mx-18 my-4 flex-wrap">
        {category.map((cat, i) => (
          <li key={i}>
            <button
              onClick={() =>
                setSearchParams(cat === "All" ? {} : { category: cat })
              }
              className={` ${selectedCategory === cat ? "bg-purple-500" : ""}  px-2 rounded-2xl py-0.5 cursor-pointer`}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
      <ul className="flex justify-center gap-2 flex-wrap flex-col mx-18">
        {filteredPost?.map((post) => (
          <li key={post.$id} className="mx-1">
            <MainPostCard {...post} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AllPosts;

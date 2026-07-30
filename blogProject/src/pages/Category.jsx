import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/post";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "../store/PostSlice";
import { Container, PostCard } from "../components";
import { Link, NavLink } from "react-router-dom";
import MainPostCard from "../components/MainPostCard";

function Category() {
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.post);
  const authStatus = useSelector((state) => state.auth.status);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPost =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  useEffect(() => {
    if (!authStatus) return;
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        dispatch(setPosts(posts.documents));
      }
    });
  }, [dispatch]);

  const category = [
    {
      name: "Technology",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgq8ipsYQL1olDMKoV8x5X5fELfkzJVZVIqQ&s",
    },
    {
      name: "Travel",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4ADJ0HDnaJDHCCnTwnukpCMCpLlzEo5UfxQ&s",
    },
    {
      name: "Music",
      // image:
      //   "https://marooush.de/wp-content/uploads/2022/02/dj-placeholder.jpg",
      image:
        "https://img.magnific.com/free-vector/musical-notes-frame-with-text-space_1017-32857.jpg?semt=ais_test_b&w=740&q=80",
    },
    {
      name: "Health",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNNYrwNEW5RCPSphzQxT2mKU4U4L0cqFhCPw&s",
    },
    {
      name: "Design",
      image:
        "https://static.vecteezy.com/system/resources/thumbnails/051/263/584/small/vibrant-fluid-art-in-pink-and-blue-with-gold-accents-for-modern-design-photo.jpg",
    },
    {
      name: "Lifestyle",
      image:
        "https://imageio.forbes.com/specials-images/imageserve/5f1a3cd55d2a8e380e4ab415/Young-woman-practicing-yoga-in-park-at-sunset/0x0.jpg?height=473&width=480&fit=bounds",
    },
    {
      name: "Business",
      image:
        "https://www.polk.edu/wp-content/uploads/Interview-Medium-500x333.jpeg",
    },
    {
      name: "Food",
      image:
        "https://cdn.create.vista.com/api/media/small/308655672/stock-photo-top-view-plate-fancy-cow-made-food-fruits-purple-background",
    },
  ];

  return (
    <div className="w-full mt-5 flex flex-col">
      <h2 className="text-black text-2xl font-semibold mx-18">
        All Categories
      </h2>
      <p className="mx-18 mb-2">
        Explore all our blogs by your favourite topics
      </p>
      <ul className="flex justify-start gap-3 flex-wrap mx-18 space-y-3">
        {category.map((cat, i) => {
          const blogCount = posts.filter(
            (post) => post.category === cat.name,
          ).length;
          return (
            <li key={i} className="">
              <Link to={`/all-posts?category=${cat.name}`}>
                <img
                  src={cat.image}
                  alt="img"
                  className="w-68 h-35 object-cover rounded "
                />
              </Link>
              <h2 className={`px-2 rounded-2xl font-semibold`}>{cat.name}</h2>
              <p className="px-2 text-gray-600"> {blogCount} Blogs</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Category;

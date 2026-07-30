import React, { useEffect, useState } from "react";
import { CoverImage, PostCard } from "../components";
import appwriteService from "../appwrite/post";
import { setPosts } from "../store/PostSlice";
import { useDispatch, useSelector } from "react-redux";
import {
  FaLaptopCode,
  FaPlaneDeparture,
  FaMusic,
  FaHeartbeat,
  FaPaintBrush,
  FaSyncAlt,
  FaHamburger,
  FaBriefcase,
} from "react-icons/fa";

import {
  FaPenNib,
  FaBookOpen,
  FaFeatherAlt,
  FaEdit,
  FaNewspaper,
} from "react-icons/fa";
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

  const category = [
    {
      name: "Technology",
      logo: <FaLaptopCode />,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      name: "Travel",
      logo: <FaPlaneDeparture />,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      name: "Music",
      logo: <FaMusic />,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      name: "Health",
      logo: <FaHeartbeat />,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      name: "Design",
      logo: <FaPaintBrush />,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      name: "Lifestyle",
      logo: <FaSyncAlt />,
      color: "text-blue-800",
      bg: "bg-blue-50",
    },
    {
      name: "Business",
      logo: <FaBriefcase />,
      color: "text-indigo-800",
      bg: "bg-indigo-50",
    },
    {
      name: "Food",
      logo: <FaHamburger />,
      color: "text-orange-800",
      bg: "bg-orange-50",
    },
  ];

  const featuredPost = FilteredPost[7];

  // return (
  //   <div className="w-full flex flex-col">
  //     <div className="w-full h-auto ">
  //       {featuredPost && <CoverImage {...featuredPost} />}
  //     </div>

  //     <div className="flex w-full h-auto bg-gray-50 flex-col mt-5">
  //       <h2 className="text-black font-semibold text-xl px-10 md:px-8">
  //         Browse by Categories
  //       </h2>
  //       <ul className="flex mt-3 flex-wrap justify-center">
  //         {category.map((cat, i) => {
  //           const postCount = posts.filter(
  //             (post) => post.category === cat.name,
  //           ).length;
  //           return (
  //             <Link to={`all-posts?category=${cat.name}`}>
  //               <li
  //                 key={i}
  //                 className={`${cat.bg} flex flex-col border border-gray-200 rounded mr-2 w-36 px-5 py-1`}
  //               >
  //                 <span
  //                   className={`${cat.color} border border-gray-200 w-6 px-0.5`}
  //                 >
  //                   {cat.logo}
  //                 </span>
  //                 <h2 className="">{cat.name}</h2>
  //                 <p className="text-gray-600">{postCount} Blogs</p>
  //               </li>
  //             </Link>
  //           );
  //         })}
  //       </ul>

  //       <h2 className="px-12 md:px-9 mt-8 flex justify-between">
  //         <span className="text-xl text-black font-semibold">Latest Blogs</span>
  //         <Link to={"/all-posts"}>
  //           <span className="text-purple-500 font-semibold">View all</span>
  //         </Link>
  //       </h2>
  //       <ul className="flex flex-wrap justify-center gap-2">
  //         {FilteredPost.length === 0 && <p>No Posts Yet....</p>}

  //         {FilteredPost?.slice(0, 4).map((post) => (
  //           <li key={post.$id} className="mx-1">
  //             <PostCard {...post} />
  //           </li>
  //         ))}
  //       </ul>
  //     </div>
  //   </div>
  // );

  return (
    <div className="w-full flex flex-col">
      {/* Featured Post */}
      <div className="w-full h-auto">
        {featuredPost && <CoverImage {...featuredPost} />}
      </div>

      {/* Main Content */}
      <div className="w-full h-auto bg-gray-50 mt-5 py-5">
        {/* Browse by Categories */}
        <div className="w-full max-w-7xl mx-auto px-12 md:px-5">
          <h2 className="text-black font-semibold text-xl">
            Browse by Categories
          </h2>

          <ul className="flex mt-3 flex-wrap justify-center">
            {category.map((cat) => {
              const postCount = posts.filter(
                (post) => post.category === cat.name,
              ).length;

              return (
                <Link to={`all-posts?category=${cat.name}`} key={cat.name}>
                  <li
                    className={`${cat.bg} flex flex-col border border-gray-200 rounded mr-2 w-36 px-5 py-1`}
                  >
                    <span
                      className={`${cat.color} border border-gray-200 w-6 px-0.5`}
                    >
                      {cat.logo}
                    </span>

                    <h2>{cat.name}</h2>

                    <p className="text-gray-600">{postCount} Blogs</p>
                  </li>
                </Link>
              );
            })}
          </ul>
        </div>

        {/* Latest Blogs */}
        <div className="w-full max-w-7xl mx-auto px-12 md:px-5">
          <div className="mt-8 flex justify-between items-center">
            <h2 className="text-xl text-black font-semibold">Latest Blogs</h2>

            <Link to="/all-posts">
              <span className="text-purple-500 font-semibold hover:underline">
                View all
              </span>
            </Link>
          </div>

          <ul className="flex flex-wrap justify-center gap-2 mt-3">
            {FilteredPost.length === 0 && <p>No Posts Yet....</p>}

            {FilteredPost.slice(0, 4).map((post) => (
              <li key={post.$id} className="mx-1">
                <PostCard {...post} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;

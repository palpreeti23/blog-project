import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { FaUserCircle, FaFeatherAlt, FaBookOpen } from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import Logo from "../Logo";
import { setPosts } from "../../store/PostSlice";
import appwriteService from "../../appwrite/post";

function Header() {
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.status);

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Categories",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Blogs",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "About",
      slug: "/about",
      active: authStatus,
    },
  ];

  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.post);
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

  useEffect(() => {
    if (!searchQuery) {
      setFilteredPost(posts);
      return;
    }

    const searchItem = (searchQuery || "").toLowerCase();
    const searchedPost = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchItem) ||
        post.content.toLowerCase().includes(searchItem),
    );

    setFilteredPost(searchedPost);
  }, [posts, searchQuery]);

  const handleKeyStroke = (e) => {
    if (e.key === "Enter" && searchQuery.trim() !== "") {
      if (!recentSearch.includes(searchQuery)) {
        setRecentSearch((prev) => [searchQuery, ...prev].slice(0, 5));
      }
    }
  };

  return (
    <div className="w-full h-auto ">
      <nav className="py-2 bg-white text-gray-600 ">
        <div className="flex flex-wrap justify-around ">
          <div className="font-semibold pacifico-regular text-2xl px-8 pt-1 text-black flex">
            <span>
              <FaFeatherAlt
                size={28}
                className="text-white bg-purple-700 p-1 rounded-2xl mt-0.5"
              />
            </span>
            BLOG
          </div>

          <ul className="flex-1 outline-none flex flex-wrap justify-end gap-6 text-lg pt-2 mr-10 ">
            {navItems.map((items) =>
              items.active ? (
                <li className="mx-2 px-2 " key={items.name}>
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "text-purple-700 underline" : ""
                    }
                    to={items.slug}
                  >
                    {items.name}
                  </NavLink>
                </li>
              ) : null,
            )}

            {authStatus && (
              <div className="flex">
                <input
                  type="text"
                  className="w-full border border-gray-200 bg-gray-200 rounded px-3 "
                  placeholder="Search here..."
                  value={searchQuery}
                  onKeyDown={handleKeyStroke}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}

            {authStatus && (
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-orange-400" : ""
                  }
                  to={"/you"}
                >
                  <FaUserCircle size={30} className="pl-2" />
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Header;

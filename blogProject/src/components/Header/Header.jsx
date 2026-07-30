import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaUserCircle, FaFeatherAlt } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { setPosts } from "../../store/PostSlice";
import appwriteService from "../../appwrite/post";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authStatus = useSelector((state) => state.auth.status);
  const { posts } = useSelector((state) => state.post);

  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", slug: "/", active: true },
    { name: "Signup", slug: "/signup", active: !authStatus },
    { name: "Login", slug: "/login", active: !authStatus },
    { name: "Categories", slug: "/category", active: authStatus },
    { name: "Blogs", slug: "/all-posts", active: authStatus },
    { name: "About", slug: "/about", active: authStatus },
  ];

  useEffect(() => {
    if (!authStatus) return;

    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        dispatch(setPosts(posts.documents));
      }
    });
  }, [dispatch, authStatus]);

  const handleKeyStroke = (e) => {
    if (e.key === "Enter" && searchQuery.trim() !== "") {
      navigate(`/all-posts?search=${searchQuery}`);
      setSearchQuery("");
      setMenuOpen(false);
    }
  };

  return (
    <header className="w-full">
      <nav
        className={`w-full z-50 py-2 ${
          isHomePage
            ? "absolute top-0 left-0 bg-black/40 text-white"
            : "bg-white shadow-sm text-black"
        }`}
      >
        <div className="w-full">
          <div className="hidden md:flex justify-around items-center">
            {/* Logo */}
            <div
              className={`font-semibold pacifico-regular text-2xl md:px-8 px-2 pt-1 flex items-center gap-1 ${
                isHomePage ? "text-white" : "text-black"
              }`}
            >
              <FaFeatherAlt
                size={28}
                className="text-white bg-purple-700 p-1 rounded-2xl mt-0.5"
              />
              <span>BLOG</span>
            </div>

            {/* Nav items */}
            <ul className="flex-1 outline-none flex  justify-end items-center md:gap-6 text-lg pt-2 md:mr-10">
              {navItems.map((item) =>
                item.active ? (
                  <li className="mx-2 px-2" key={item.name}>
                    <NavLink
                      to={item.slug}
                      className={({ isActive }) =>
                        isActive
                          ? "text-purple-700 underline"
                          : isHomePage
                            ? "text-white"
                            : "text-black"
                      }
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ) : null,
              )}

              {authStatus && (
                <li className="flex items-center">
                  <input
                    type="text"
                    className="w-44 lg:w-52 border border-gray-200 bg-gray-300 rounded-lg px-3  text-gray-700 outline-none"
                    placeholder="Search here..."
                    value={searchQuery}
                    onKeyDown={handleKeyStroke}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </li>
              )}

              {authStatus && (
                <li>
                  <NavLink
                    to="/you"
                    className={({ isActive }) =>
                      isActive
                        ? "text-purple-700"
                        : isHomePage
                          ? "text-white"
                          : "text-black"
                    }
                  >
                    <FaUserCircle size={30} className="pl-2" />
                  </NavLink>
                </li>
              )}
            </ul>
          </div>

          <div className="flex md:hidden items-center justify-between px-4 py-2">
            {/* Logo */}
            <div
              className={`font-semibold pacifico-regular text-2xl flex items-center gap-1 ${
                isHomePage ? "text-white" : "text-black"
              }`}
            >
              <FaFeatherAlt
                size={28}
                className="text-white bg-purple-700 p-1 rounded-2xl"
              />
              <span>BLOG</span>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? (
                <HiX
                  size={28}
                  className={isHomePage ? "text-white" : "text-black"}
                />
              ) : (
                <HiMenu
                  size={28}
                  className={isHomePage ? "text-white" : "text-black"}
                />
              )}
            </button>
          </div>

          {menuOpen && (
            <div
              className={`md:hidden mx-4 mt-2 rounded-xl p-4 shadow-lg ${
                isHomePage
                  ? "bg-black/70 backdrop-blur-sm text-white"
                  : "bg-white text-black"
              }`}
            >
              <ul className="flex flex-col gap-4 text-base">
                {navItems.map(
                  (item) =>
                    item.active && (
                      <li key={item.name}>
                        <NavLink
                          to={item.slug}
                          onClick={() => setMenuOpen(false)}
                          className={({ isActive }) =>
                            isActive ? "text-purple-500 font-medium" : ""
                          }
                        >
                          {item.name}
                        </NavLink>
                      </li>
                    ),
                )}
              </ul>

              {authStatus && (
                <div className="mt-4 flex flex-col gap-4">
                  <input
                    type="text"
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none"
                    placeholder="Search here..."
                    value={searchQuery}
                    onKeyDown={handleKeyStroke}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />

                  <NavLink
                    to="/you"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2"
                  >
                    <FaUserCircle size={26} />
                    <span>Profile</span>
                  </NavLink>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;

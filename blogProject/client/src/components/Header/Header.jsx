import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaUserCircle, FaFeatherAlt } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { setPosts } from "../../store/PostSlice";
import appwriteService from "../../services/post";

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
        className={`w-full z-50 ${
          isHomePage
            ? "absolute top-0 left-0 text-white"
            : "bg-white/85 backdrop-blur-lg border-b border-slate-200 text-slate-900"
        }`}
      >
        <div className="w-full">
          <div className="page-container hidden md:flex items-center h-16">
            {/* Logo: links home */}
            <Link
              to="/"
              aria-label="Blog home"
              className={`group font-display font-semibold text-2xl tracking-tight flex items-center gap-2 ${
                isHomePage ? "text-white" : "text-slate-900"
              }`}
            >
              <FaFeatherAlt
                size={30}
                className="text-white bg-linear-to-br from-brand-400 to-brand-700 p-1.5 rounded-lg shadow-md shadow-brand-900/30 transition-transform duration-300 group-hover:-rotate-12"
              />
              <span>BLOG</span>
            </Link>

            {/* Nav items */}
            <ul className="flex-1 outline-none flex justify-end items-center gap-1 text-sm font-medium">
              {navItems.map((item) =>
                item.active ? (
                  <li key={item.name}>
                    <NavLink
                      to={item.slug}
                      className={({ isActive }) =>
                        isActive
                          ? "px-3.5 py-2 rounded-full bg-brand-600 text-white shadow-sm shadow-brand-900/20"
                          : isHomePage
                            ? "px-3.5 py-2 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                            : "px-3.5 py-2 rounded-full text-slate-600 hover:text-brand-700 hover:bg-brand-50 transition-colors"
                      }
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ) : null,
              )}

              {authStatus && (
                <li className="flex items-center ml-4">
                  <input
                    type="text"
                    className="w-44 lg:w-60 rounded-full border border-slate-200 bg-slate-100/90 px-4 py-2 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-brand-400 focus:ring-4 focus:ring-brand-500/20"
                    placeholder="Search here..."
                    value={searchQuery}
                    onKeyDown={handleKeyStroke}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </li>
              )}

              {authStatus && (
                <li className="flex items-center ml-3">
                  <NavLink
                    to="/you"
                    className={({ isActive }) =>
                      isActive
                        ? "text-brand-400"
                        : isHomePage
                          ? "text-white/90 hover:text-white transition-colors"
                          : "text-slate-400 hover:text-brand-600 transition-colors"
                    }
                  >
                    <FaUserCircle size={30} />
                  </NavLink>
                </li>
              )}
            </ul>
          </div>

          <div className="flex md:hidden items-center justify-between px-4 h-16">
            {/* Logo: links home */}
            <Link
              to="/"
              aria-label="Blog home"
              className={`group font-display font-semibold text-2xl tracking-tight flex items-center gap-2 ${
                isHomePage ? "text-white" : "text-slate-900"
              }`}
            >
              <FaFeatherAlt
                size={30}
                className="text-white bg-linear-to-br from-brand-400 to-brand-700 p-1.5 rounded-lg shadow-md shadow-brand-900/30 transition-transform duration-300 group-hover:-rotate-12"
              />
              <span>BLOG</span>
            </Link>

            <button className="p-1.5 rounded-lg cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? (
                <HiX
                  size={28}
                  className={isHomePage ? "text-white" : "text-slate-900"}
                />
              ) : (
                <HiMenu
                  size={28}
                  className={isHomePage ? "text-white" : "text-slate-900"}
                />
              )}
            </button>
          </div>

          {menuOpen && (
            <div
              className={`md:hidden mx-4 mb-3 rounded-2xl p-3 shadow-xl ring-1 ${
                isHomePage
                  ? "bg-slate-950/85 backdrop-blur-md text-white ring-white/10"
                  : "bg-white text-slate-900 ring-slate-200"
              }`}
            >
              <ul className="flex flex-col gap-1 text-base font-medium">
                {navItems.map(
                  (item) =>
                    item.active && (
                      <li key={item.name}>
                        <NavLink
                          to={item.slug}
                          onClick={() => setMenuOpen(false)}
                          className={({ isActive }) =>
                            isActive
                              ? "block px-3 py-2 rounded-lg bg-brand-600 text-white"
                              : "block px-3 py-2 rounded-lg hover:bg-slate-500/10 transition-colors"
                          }
                        >
                          {item.name}
                        </NavLink>
                      </li>
                    ),
                )}
              </ul>

              {authStatus && (
                <div className="mt-3 pt-3 border-t border-slate-500/20 flex flex-col gap-2">
                  <input
                    type="text"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
                    placeholder="Search here..."
                    value={searchQuery}
                    onKeyDown={handleKeyStroke}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />

                  <NavLink
                    to="/you"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg font-medium hover:bg-slate-500/10 transition-colors"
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

import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { FaUserCircle, FaFeatherAlt, FaBookOpen } from "react-icons/fa";

function Footer() {
  return (
    <footer className="w-full h-auto mt-8 bg-gray-900 text-gray-400 flex justify-center items-center ">
      <div className="flex flex-col flex-wrap my-8">
        <div className="flex justify-around md:gap-25 gap-3 flex-wrap ">
          <div className="my-1 flex flex-col ">
            <h2 className="text-white font-bold uppercase flex">
              <span>
                <FaFeatherAlt
                  size={23}
                  className="text-white bg-purple-700 p-1 rounded-2xl mr-1.5"
                />
              </span>
              <span> Blog</span>
            </h2>
            <p className="w-60 text-left">
              A platform for writers and readers to share ideas, stories and
              knowledge.
            </p>
            <ul className="my-2 text-left pl-2 flex gap-6">
              <li className=" my-1">
                <Link to={"https://github.com/palpreeti23"}>
                  <FaGithub />
                </Link>
              </li>
              <li className=" my-1">
                <Link to={"https://www.linkedin.com/in/preeti-pal-955409236/"}>
                  <FaLinkedin />
                </Link>
              </li>
              <li className="my-1 ">
                <Link to={"https://x.com/Palpreeti05"}>
                  <FaXTwitter />
                </Link>
              </li>
            </ul>
          </div>

          <div className="my-1 flex flex-col ">
            <p className="text-white font-bold">QUICK LINKS</p>
            <ul className="my-2 ml-4 text-left pl-2 ">
              <li className=" my-1">
                <Link to={"/"}>Home</Link>
              </li>
              <li className=" my-1">
                <Link to={"/about"}>About</Link>
              </li>
              <li className="my-1 ">
                <Link to={"/you"}>Blogs</Link>
              </li>
              <li className="my-1 ">
                <Link to={"/you"}>Categories</Link>
              </li>
              <li className="my-1 ">
                <Link to={"/you"}>Profile</Link>
              </li>
            </ul>
          </div>

          <div className="my-1 flex flex-col  ">
            <p className="text-white font-bold uppercase">Categories</p>
            <ul className="my-2 ml-4 text-left pl-2  ">
              <li className="my-1">Technology</li>
              <li className="my-1">Travel</li>
              <li className="my-1">Health</li>
              <li className="my-1">Music</li>
              <li className="my-1">Design</li>
              <li className="my-1">Lifecycle</li>
            </ul>
          </div>
          {/* 
          <div className="my-1 flex flex-col ">
            <p className="text-white font-bold px-3">TECH</p>
            <ul className="my-2 ml-4 text-left pl-2  ">
              <li className="my-1">React</li>
              <li className="my-1">Tailwind</li>
              <li className="my-1">Appwrite</li>
            </ul>
          </div> */}

          <div className="my-1 flex flex-col ">
            <p className="text-white font-bold px-3">For Writers</p>
            <ul className="my-2 ml-4 text-left pl-2 ">
              <li className="my-1">Write for us</li>
              <li className="my-1">Writer guidelines</li>
              <li className="my-1">Help center</li>
              <li className="my-1">Terms of use</li>
            </ul>
          </div>
        </div>
        <div className=" text-white text-center font-medium mx-auto mb-4">
          <p>&copy; 2025 All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import appwriteService from "../appwrite/post";
import { FaUserCircle } from "react-icons/fa";
import { FaRegClock, FaShare } from "react-icons/fa";

function CoverImage({
  title,
  featuredImage,
  $id,
  slug,
  content,
  $createdAt,
  authorName,
  category,
}) {
  const navigate = useNavigate();
  const CalculateReadTime = (content) => {
    const text = content.replace(/<[^>]*>/g, ""); //remove html tags
    const word = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(word / 200);
    return `${minutes} min read`;
  };

  return (
    <div className="w-full h-100 relative ">
      <img
        className="w-full h-full object-cover"
        src="https://t4.ftcdn.net/jpg/11/74/99/85/360_F_1174998594_QpZ9QsEeBG4L9bGUUWfLvHTvc4hwoMhC.jpg"
        alt="image"
      />

      <div className="absolute top-1/2 left-1/2 md:left-1/4 transform -translate-x-1/2 -translate-y-1/2 p-4 rounded text-center md:text-left w-full md:w-4/7 flex justify-center">
        <div className="md:w-2/3 w-full md:space-y-1">
          <h2 className="md:text-4xl text-3xl text-white font-semibold my-3 ">
            Thoughts, stories and ideas that inspire.
          </h2>
          <p className="font-xl text-white mb-2 ">
            Explore amzing blogs on technology, travel, health and more from
            amazing writers
          </p>

          <button
            onClick={() => navigate("/all-posts")}
            className="md:w-1/3 w-full py-1 rounded bg-purple-700 shadow shadow-gray-600 text-white my-3 font-semibold mr-3 cursor-pointer "
          >
            Explore Blogs
          </button>
          <button
            onClick={() => navigate("/you/create-post")}
            className="md:w-1/3 w-full py-1 rounded bg-transparant shadow shadow-gray-500 text-white my-3 font-semibold cursor-pointer"
          >
            Write a Blog
          </button>
        </div>
      </div>

      <div className="bg-black/10 hidden md:block backdrop-blur-sm  w-55 rounded-2xl flex flex-col absolute top-1/2 right-20 transform -translate-x-1/4 -translate-y-1/2 p-3 text-white border border-gray-500 ">
        <h2 className="mb-2">Featured Blog</h2>
        <div className="w-full relative">
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt="img"
            className="w-full h-30 object-cover rounded-2xl "
          />
        </div>
        <span className="bg-purple-500 rounded text-center w-1/4 text-sm absolute top-1/2 left-4 translate-y-2">
          {category}
        </span>
        <h2 className=" text-gray-200 mt-1">{title}</h2>
        <div className="flex text-gray-400 mt-2">
          <FaUserCircle className="mt-1 mr-2 text-lg" />
          <h3 className="mr-9">{authorName}</h3>
          <p className="flex ">
            <FaRegClock className="mt-1 p-0.5" />
            <span className="">{CalculateReadTime(content)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CoverImage;

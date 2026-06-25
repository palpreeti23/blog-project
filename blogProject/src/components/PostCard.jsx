import React, { useState } from "react";
import { Link } from "react-router-dom";
import appwriteService from "../appwrite/post";
import parse from "html-react-parser";
import { FaUserCircle } from "react-icons/fa";

function PostCard({
  title,
  featuredImage,
  $id,
  content,
  $createdAt,
  authorName,
}) {
  const images = featuredImage
    ? appwriteService.getFilePreview(featuredImage)
    : null;

  const [expand, setExpand] = useState(false);

  const CalculateReadTime = (content) => {
    const text = content.replace(/<[^>]*>/g, ""); //remove html tags
    const word = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(word / 200);
    return `${minutes} min read`;
  };

  return (
    <div className="w-72 h-auto rounded-xl border border-gray-100 bg-gray-200 shadow-gray-400 shadow-2xl my-3 ">
      <div className="flex flex-col ">
        <Link to={`/post/${$id}`}>
          <img
            className="w-full h-40 object-cover rounded-xl"
            src={images}
            alt="placeholder"
          />
        </Link>
        <h2 className="text-gray-900 text-xl text-left px-3 py-1 ">{title}</h2>
        <div className="flex text-gray-600 mx-1 ">
          <FaUserCircle className="mt-1 mx-2 text-xl" />
          <h3 className="text-gray-600 mr-3 text-xl ">{authorName}</h3>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <p className="  px-3">
            {new Date($createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
          <span className=" text-xl leading-none flex items-center">•</span>
          <p className="">{CalculateReadTime(content)}</p>
        </div>
      </div>
    </div>
  );
}

export default PostCard;

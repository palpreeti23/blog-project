import React, { useState } from "react";
import { Link } from "react-router-dom";
import appwriteService from "../services/post";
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
    <div className="group w-full h-full rounded-2xl bg-white border border-slate-200 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 hover:border-slate-300">
      <div className="flex flex-col h-full">
        <Link to={`/post/${$id}`} className="block overflow-hidden">
          <img
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
            src={images}
            alt="placeholder"
          />
        </Link>
        <h2 className="font-display text-slate-900 text-xl font-semibold leading-snug text-left mx-5 mt-5 mb-3 line-clamp-2 group-hover:text-brand-700 transition-colors">{title}</h2>
        <div className="flex items-center text-slate-600 px-5 mt-auto">
          <FaUserCircle className="mr-2 text-xl text-slate-300" />
          <h3 className="text-slate-700 text-sm font-medium truncate">{authorName}</h3>
        </div>
        <div className="flex items-center gap-2 text-slate-400 text-xs px-5 pt-2 pb-5">
          <p>
            {new Date($createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
          <span className="leading-none flex items-center">•</span>
          <p className="">{CalculateReadTime(content)}</p>
        </div>
      </div>
    </div>
  );
}

export default PostCard;

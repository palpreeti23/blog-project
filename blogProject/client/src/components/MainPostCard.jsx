import React, { useState } from "react";
import { Link } from "react-router-dom";
import appwriteService from "../services/post";
import { useSelector } from "react-redux";

function MainPostCard({
  title,
  featuredImage,
  $id,
  slug,
  content,
  $createdAt,
  authorName,
  category,
}) {
  const { posts } = useSelector((state) => state.post);
  const userData = useSelector((state) => state.auth.userData);
  const authorPosts = posts.filter((post) => post.userId === userData.$id);

  const images = featuredImage
    ? appwriteService.getFilePreview(featuredImage)
    : null;

  const [expand, setExpand] = useState(false);
  console.log(title);

  const CalculateReadTime = (content) => {
    const text = content.replace(/<[^>]*>/g, ""); //remove html tags
    const word = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(word / 200);
    return `${minutes} min read`;
  };

  return (
    <div className="group w-full h-auto rounded-2xl bg-white border border-slate-200 p-3 transition-all duration-300 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5">
      <div className="md:flex-row flex flex-col w-full gap-5">
        <Link to={`/post/${$id}`} className="block shrink-0 overflow-hidden rounded-xl">
          <div className="md:w-72 md:h-48 h-52 w-full">
            <img
              className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
              src={images}
              alt="placeholder"
            />
          </div>
        </Link>

        <div className="px-2 md:px-0 py-1 flex-1 min-w-0">
          <p className="text-brand-600 pt-2 text-xs font-semibold uppercase tracking-[0.15em]">{category}</p>
          <h2 className="font-display text-slate-900 text-xl md:text-2xl text-left font-semibold leading-snug mt-1.5 group-hover:text-brand-700 transition-colors">
            {title}
          </h2>

          <div className="w-full md:w-5/6 mt-2">
            <p
              className="text-slate-500 text-left overflow-hidden leading-relaxed"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {content.replace(/<[^>]*>/g, "")}
            </p>
          </div>
          <p className="text-slate-800 text-xs font-semibold uppercase tracking-wider mt-4"> - {authorName}</p>
          <div className="flex items-center gap-4 text-slate-400 text-sm pt-1">
            <p className="">
              {new Date($createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>

            <p className="">{CalculateReadTime(content)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainPostCard;

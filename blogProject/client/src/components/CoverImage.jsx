import React from "react";
import { useNavigate } from "react-router-dom";
import appwriteService from "../services/post";
import { FaUserCircle } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";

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
    <div className="relative  mb-4 overflow-hidden bg-brand-950 shadow-sm shadow-brand-950/20">
      <img
        className="absolute inset-0 w-full h-full object-cover brightness-[0.6] scale-105"
        src="https://t4.ftcdn.net/jpg/11/74/99/85/360_F_1174998594_QpZ9QsEeBG4L9bGUUWfLvHTvc4hwoMhC.jpg"
        alt="image"
      />
      {/* Tint the photo towards the brand violet and keep the text readable */}
      <div className="absolute inset-0 bg-linear-to-r from-brand-950/90 via-brand-950/45 to-brand-950/10"></div>
      <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-black/60 to-transparent"></div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-brand-950/60 to-transparent"></div>

      <div className="page-container relative flex items-center justify-between gap-12 pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="w-full max-w-xl text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-100 ring-1 ring-inset ring-white/20 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-300"></span>
            Stories worth reading
          </span>
          <h1 className="font-display md:text-[3.5rem] text-4xl text-white font-semibold leading-[1.05] tracking-tight mt-5 mb-4">
            Thoughts, stories and ideas that inspire.
          </h1>
          <p className="text-lg text-brand-100/80 mb-8 max-w-lg leading-relaxed mx-auto md:mx-0">
            Explore amazing blogs on technology, travel, health and more from
            amazing writers
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <button
              onClick={() => navigate("/all-posts")}
              className="px-7 py-3.5 rounded-full bg-brand-500 hover:bg-brand-400 text-white text-sm font-semibold cursor-pointer shadow-lg shadow-brand-950/50 transition-colors"
            >
              Explore Blogs
            </button>
            <button
              onClick={() => navigate("/you/create-post")}
              className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 ring-1 ring-inset ring-white/30 backdrop-blur-sm text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Write a Blog
            </button>
          </div>
        </div>

        <div className="relative hidden md:block w-80 shrink-0 rounded-3xl bg-white/10 p-4 text-white ring-1 ring-white/20 shadow-2xl shadow-brand-950/60 backdrop-blur-xl">
          <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-100/80">Featured Blog</h2>
          <div className="w-full relative overflow-hidden rounded-2xl">
            <img
              src={appwriteService.getFilePreview(featuredImage)}
              alt="img"
              className="w-full h-36 object-cover"
            />
          </div>
          <span className="bg-brand-600/90 backdrop-blur rounded-full px-2.5 py-0.5 text-center text-xs font-semibold absolute top-15 left-6 shadow">
            {category}
          </span>
          <h2 className="font-display text-lg leading-snug text-white mt-3 line-clamp-2">{title}</h2>
          <div className="flex items-center text-brand-100/70 text-sm mt-3 pt-3 border-t border-white/10">
            <FaUserCircle className="mr-2 text-lg" />
            <h3 className="mr-auto truncate">{authorName}</h3>
            <p className="flex items-center gap-1 shrink-0">
              <FaRegClock className="text-xs" />
              <span className="">{CalculateReadTime(content)}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoverImage;

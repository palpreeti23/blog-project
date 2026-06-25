import React, { useState } from "react";
import { Link } from "react-router-dom";
import appwriteService from "../appwrite/post";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import Category from "../pages/Category";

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
    <div className="w-full h-auto rounded-xl border border-gray-200  shadow-gray-200 my-1 ">
      <div className="md:flex-row flex flex-col w-full ">
        <Link to={`/post/${$id}`}>
          <div className="md:w-60 md:h-40">
            <img
              className="w-full h-full object-cover rounded-xl"
              src={images}
              alt="placeholder"
            />
          </div>
        </Link>

        <div className="px-5">
          <p className="text-purple-500 pt-2 font-semibold">{category}</p>
          <h2 className="text-gray-900 text-xl text-left font-semibold ">
            {title}
          </h2>

          <div className="w-2/3">
            <p
              className="text-gray-600 text-left overflow-hidden"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {content.replace(/<[^>]*>/g, "")}
            </p>
          </div>
          <p className="text-gray-800 uppercase"> - {authorName}</p>
          <div className="flex items-center gap-5 text-gray-600 pt-1">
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

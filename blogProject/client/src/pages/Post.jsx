import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import appwriteService from "../services/post";
import { deletePost, setPost } from "../store/PostSlice";
import { useDispatch, useSelector } from "react-redux";
import parse from "html-react-parser";
import { Comments, LikeSection } from "../components";
import { Link } from "react-router-dom";
import commentService from "../services/comment";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegClock } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";

function Post() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { post } = useSelector((state) => state.post);
  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = post && userData ? post.userId === userData.$id : false;
  const [open, setOpen] = useState(false);
  const [commentOpen, setCommentOpen] = useState(false);
  const [comments, setComments] = useState(0);

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) {
          dispatch(setPost(post));

          commentService.getComments(post.$id).then((res) => {
            if (res) {
              dispatch(setComments(res.documents));
            }
          });
        }
      });
    }
  }, [slug, dispatch]);

  const CalculateReadTime = (content) => {
    const text = content.replace(/<[^>]*>/g, ""); //remove html tags
    const word = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(word / 200);
    return `${minutes} min read`;
  };

  const deletePosts = async () => {
    setOpen(false);
    await appwriteService.deletePostData(post.$id).then((post) => {
      if (post) {
        dispatch(deletePost(post));
      }
    });
  };

  const EditPost = () => {
    setOpen(false);
    navigate(`/edit-post/${post.$id}`);
  };

  const images = post?.featuredImage
    ? appwriteService.getFilePreview(post.featuredImage)
    : false;

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/post/${post.$id}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: "Check out this blog post",
          url: shareUrl,
        });
      } catch (error) {
        console.log("Share cancelled or failed", error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
        alert("Link copied!");
      } catch (error) {
        console.log("Failed to copy link", error);
      }
    }
  };

  if (!post) {
    return <p className="py-24 text-center text-sm font-medium tracking-wide text-slate-400 animate-pulse">loading...</p>;
  }
  return (
    <div className="w-full h-auto flex flex-col items-start bg-slate-50 pb-8">
      <div className="w-full max-w-3xl flex flex-col px-5 mx-auto mb-4 pt-10 md:pt-14">
        <div className="flex items-center text-slate-500 text-sm mb-6">
          <FaUserCircle className="mr-3 text-4xl text-slate-300" />
          <h3 className="text-slate-900 mr-1 text-base font-semibold">{post.authorName}</h3>
          <p className="flex items-center">
            <span className="leading-none flex items-center mx-2 text-slate-300">
              •
            </span>
            <span>
              {new Date(post.$createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </p>
        </div>
        <div className="w-full ">
          <img
            className="h-64 md:h-[28rem] w-full rounded-2xl object-cover shadow-xl shadow-slate-900/10"
            src={images}
            alt="post image"
          />
          <div className="flex justify-between items-center mt-8">
            <span className="text-brand-700 bg-brand-50 ring-1 ring-brand-200 rounded-full text-xs font-semibold uppercase tracking-wider px-3 py-1">
              {post.category}
            </span>
            <p className="flex items-center gap-1.5 text-sm text-slate-500">
              <FaRegClock />
              <span className="">{CalculateReadTime(post.content)}</span>
            </p>
          </div>

          <h2 className="font-display text-slate-900 text-3xl md:text-5xl font-semibold tracking-tight leading-tight text-left mt-5 mb-4">
            {post.title}
          </h2>
          <p className="post-content text-slate-700 text-left text-lg leading-8 py-4">
            {parse(post.content)}
          </p>
        </div>
      </div>
      <div className="w-[calc(100%-2.5rem)] max-w-3xl flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm shadow-slate-900/5 mx-auto my-6">
        <LikeSection post={post} />
        <button
          aria-label="Comments"
          className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors cursor-pointer ${commentOpen ? "bg-brand-50 text-brand-700" : ""}`}
          onClick={() => setCommentOpen(!commentOpen)}
        >
          <i class="fa-regular fa-comment"></i>

          <span>{comments.length}</span>
        </button>

        <button
          className="ml-auto flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors cursor-pointer"
          onClick={handleShare}
        >
          <FaShareNodes className="text-base" />
          <span className="capitalize">share</span>
        </button>

        {isAuthor && (
          <div className="relative ">
            <button
              aria-label="Post options"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer transition-colors"
              onClick={() => setOpen(!open)}
            >
              <BsThreeDotsVertical size={15} />
            </button>
            {open && (
              <div
                className={`flex flex-col min-w-36 p-1.5 text-sm bg-white ring-1 ring-slate-200 shadow-xl shadow-slate-900/10 text-slate-700
               items-stretch rounded-xl absolute right-0 top-12 z-20`}
              >
                <button
                  className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 cursor-pointer transition-colors"
                  onClick={EditPost}
                >
                  Edit
                </button>

                <button
                  className="text-left px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                  onClick={deletePosts}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {commentOpen && (
        <div className="w-[calc(100%-2.5rem)] max-w-3xl mx-auto mb-5">
          <Comments />
        </div>
      )}
    </div>
  );
}

export default Post;

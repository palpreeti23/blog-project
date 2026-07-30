import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/post";
import { deletePost, setPost } from "../store/PostSlice";
import { useDispatch, useSelector } from "react-redux";
import parse from "html-react-parser";
import { Container, Comments, Button, LikeSection } from "../components";
import { Link } from "react-router-dom";
import commentService from "../appwrite/comment";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegClock, FaShare } from "react-icons/fa";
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

  // const handleShare = async () => {
  //   try {
  //     await navigator.clipboard.writeText(window.location.href);
  //     alert("copied to clipboard");
  //   } catch (error) {
  //     console.error("Failed to copy link:", error);
  //   }
  // };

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
    return <p>loading...</p>;
  }
  return (
    <div className="w-full h-auto flex flex-col items-start ">
      <div className="w-[85%] flex flex-col rounded-xl p-2 mx-auto mb-5">
        <div className="flex text-gray-600 my-4  ">
          <FaUserCircle className="mt-1 mx-2 text-2xl" />
          <h3 className="text-gray-800 mr-3 text-xl ">{post.authorName}</h3>
          <p className="mt-1 flex">
            <span className=" text-xl leading-none flex items-center mx-1">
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
            className="h-90 w-full rounded object-cover"
            src={images}
            alt="post image"
          />
          <div className="flex justify-between mt-2">
            <span className="text-white bg-purple-500 rounded-2xl text-lg text-left px-3  mx-3 ">
              {post.category}
            </span>
            <p className="flex text-gray-600">
              <FaRegClock className="mt-1 p-0.5" />
              <span className="">{CalculateReadTime(post.content)}</span>
            </p>
          </div>

          <h2 className="text-gray-900 text-2xl text-left px-3 py-2">
            {post.title}
          </h2>
          <p className="text-gray-800 text-left px-3 py-3 ">
            {parse(post.content)}
          </p>
        </div>
      </div>
      <div className="w-[85%] h-13 flex gap-3 py-3 justify-evenly bg-white rounded shadow shadow-gray-300 mx-auto my-2">
        <LikeSection post={post} />
        <button
          className=" text-gray-700 relative cursor-pointer"
          onClick={() => setCommentOpen(!commentOpen)}
        >
          <i class="fa-regular fa-comment"></i>

          <span>{comments.length}</span>
        </button>

        <button
          className="text-gray-700 relative cursor-pointer flex"
          onClick={handleShare}
        >
          <FaShareNodes className="text-xl mt-1" />
          <span className="mx-2 ">share</span>
        </button>

        {isAuthor && (
          <div className="relative ">
            <button
              className="text-gray-700 cursor-pointer ml-8"
              onClick={() => setOpen(!open)}
            >
              <BsThreeDotsVertical size={15} />
            </button>
            {open && (
              <div
                className={`flex flex-col px-5 py-1 text-sm bg-gray-50 border-gray-200 border shadow-lg shadow-gray-400 text-gray-800
               items-start rounded-sm absolute left-13 top-0 `}
              >
                <button
                  className="hover:text-blue-600 cursor-pointer"
                  onClick={EditPost}
                >
                  Edit
                </button>

                <button
                  className=" hover:text-red-600 cursor-pointer"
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
        <div className="w-[85%] mx-auto mb-5 ">
          <Comments />
        </div>
      )}
    </div>
  );
}

export default Post;

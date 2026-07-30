import React from "react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import appwriteService from "../appwrite/post";
import { setPosts } from "../store/PostSlice";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import parse from "html-react-parser";
import { Link } from "react-router-dom";
import LogoutBtn from "./Header/LogoutBtn";
import { FaUserCircle } from "react-icons/fa";
import commentService from "../appwrite/comment";
import { LikeSection } from "../components";
import {
  FaHeart,
  FaRegHeart,
  FaRegComment,
  FaThumbsDown,
  FaRegThumbsDown,
} from "react-icons/fa";

function MyPost() {
  const userData = useSelector((state) => state.auth.userData);
  const { posts } = useSelector((state) => state.post);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authorPosts = posts.filter((post) => post.userId === userData.$id);
  const [expand, setExpand] = useState(false);
  const [comments, setComments] = useState([]);
  const [totalComment, setTotalComment] = useState(0);
  const [totalLikes, setTotalLikes] = useState(0);
  const [userReaction, setUserReaction] = useState(0);

  useEffect(() => {
    const fetchComment = async () => {
      let count = 0;

      for (const post of authorPosts) {
        const res = await commentService.getComments(post.$id);
        count += res.documents.length;
      }
      setTotalComment(count);
    };
    if (authorPosts.length) {
      fetchComment();
    }
  }, [authorPosts]);

  useEffect(() => {
    const fetchLikes = async () => {
      let count = 0;

      for (const post of authorPosts) {
        const res = await commentService.likeCount({
          postId: post.$id,
          type: "like",
        });
        count += res;
      }
      setTotalLikes(count);
    };
    if (authorPosts.length) {
      fetchLikes();
    }
  }, [authorPosts]);

  useEffect(() => {
    const fetchUserReaction = async () => {
      let count = {};

      for (const post of authorPosts) {
        const likes = await commentService.likeCount({
          postId: post.$id,
          type: "like",
        });

        const dislikes = await commentService.likeCount({
          postId: post.$id,
          type: "dislike",
        });

        count[post.$id] = {
          likes,
          dislikes,
        };
      }
      setUserReaction(count);
    };
    if (authorPosts.length > 0) {
      fetchUserReaction();
    }
  }, [authorPosts]);

  useEffect(() => {
    const fetchCommentCount = async () => {
      let count = {};

      for (const post of authorPosts) {
        const res = await commentService.getComments(post.$id);
        count[post.$id] = res?.documents?.length || 0;
      }
      setComments(count);
    };
    if (authorPosts.length > 0) {
      fetchCommentCount();
    }
  }, [authorPosts]);

  useEffect(() => {
    if (!userData) return;

    appwriteService
      .getPosts([])
      .then((posts) => {
        if (posts) {
          dispatch(setPosts(posts.documents));
          commentService.getComments(postsId).then((res) => {
            if (res) {
              dispatch(setComments(res.documents));
            }
          });
        }
      })
      .finally(() => setLoading(false));
  }, [userData]);

  const authorTitles = {
    Technology: "Tech Enthusiast",
    Travel: "Travel Enthusiast",
    Food: "Food Lover",
    Business: "Business Mind",
    Lifestyle: "Lifestyle Writer",
    Health: "Health Enthusiast",
    Music: "Music Lover",
    Design: "Creative Designer",
  };

  const categoryCount = {};

  authorPosts.forEach((post) => {
    const category = post.category;
    categoryCount[category] = (categoryCount[category] || 0) + 1;
  });

  const topCategory =
    Object.keys(categoryCount).length > 0
      ? Object.keys(categoryCount).reduce((a, b) =>
          categoryCount[a] > categoryCount[b] ? a : b,
        )
      : null;

  const authorRole = topCategory ? authorTitles[topCategory] : "Writer";

  if (loading) return <p>Loading...</p>;

  return (
    <div className="w-full min-h-screen flex flex-col text-black overflow-x-hidden">
      <div className="relative">
        <img
          src="https://media.istockphoto.com/id/1470613597/nl/foto/mountain-road.jpg?s=612x612&w=0&k=20&c=V91644XhBLI2JceBj4rNAJzGEQjA_1Sqgf2h8ykDdf4="
          alt="img"
          className="w-full h-90 object-cover block"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="flex flex-col justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white">
          <div className="flex">
            <FaUserCircle size={95} className="mt-1 text-gray-300" />
            <div className="flex flex-col pt-2 px-3">
              <h2 className="text-2xl font-semibold">
                Hello, {userData.name}!👋
              </h2>
              <p className="text-gray-300 font-semibold">{authorRole}</p>
              <p className="text-gray-200">
                Write boldly, publish beautifully, and build your corner of the
                internet.
              </p>

              <div className="flex my-5 gap-3">
                <button
                  onClick={() => navigate("/you/create-post")}
                  className="hover:border hover:shadow-xl whitespace-normal md:w-1/3 w-1/2  py-1 rounded text-center bg-purple-500 hover:bg-purple-500 active:bg-purple-700 cursor-pointer  "
                >
                  + Create New Post
                </button>
                <LogoutBtn className="md:w-1/3 w-1/2 py-1 rounded border border-gray-400 bg-white hover:shadow-xl cursor-pointer" />
              </div>
            </div>
          </div>

          <ul className="flex justify-center gap-8 ml-22">
            <li className="flex flex-col items-center justify-center ">
              <span className="text-lg font-semibold text-gray-300">
                {authorPosts.length}
              </span>
              <span className="text-md text-gray-400">Blogs</span>
            </li>
            <span className="border-r h-7 border-gray-500 mt-3"></span>
            <li className="flex flex-col items-center justify-center ">
              <span className="text-lg font-semibold text-gray-300">
                {totalLikes}
              </span>
              <span className="text-md text-gray-400">Likes</span>
            </li>
            <span className="border-r h-7 border-gray-500 mt-3"></span>
            <li className="flex flex-col items-center justify-center ">
              <span className="text-lg font-semibold text-gray-300">
                {totalComment}
              </span>
              <span className="text-md text-gray-400">Comments</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-100 px-5 overflow-hidden">
        <h2 className="text-xl font-semibold py-5 text-black px-4">
          Your Posts
        </h2>
        {authorPosts.length === 0 ? (
          <p className="text-gray-500 px-9">No posts yet..</p>
        ) : (
          <ul className="my-5 flex flex-col gap-5">
            {authorPosts.map((posts) => (
              <li key={posts.$id} className="mx-4 w-[90%] flex">
                <div className="bg-gray-50 border border-gray-200 rounded-lg w-full md:flex-row flex flex-col ">
                  <Link to={`/post/${posts.$id}`}>
                    <div className=" md:w-50 h-30 w-full">
                      <img
                        className="w-full h-full  rounded-xl object-cover"
                        src={
                          posts.featuredImage
                            ? appwriteService.getFilePreview(
                                posts.featuredImage,
                              )
                            : null
                        }
                        alt="postimage"
                      />
                    </div>
                  </Link>
                  <div className="flex flex-col px-4 space-y-1">
                    <h2
                      className={`font-semibold text-lg md:text-xl text-left pt-5 `}
                    >
                      {posts.title}
                    </h2>
                    <p className=" ">
                      {new Date(posts.$createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                    <div className="flex text-gray-700 space-x-5">
                      <div className="flex">
                        <FaRegHeart className="mt-1 text-lg mr-0.5" />
                        <span>{userReaction[posts.$id]?.likes || 0}</span>
                      </div>
                      <div className="flex">
                        <FaRegThumbsDown className="mt-1 text-lg mr-0.5" />
                        <span>{userReaction[posts.$id]?.dislikes || 0}</span>
                      </div>
                      <div className="flex">
                        <FaRegComment className="mt-1 text-lg mr-0.5" />
                        <span>{comments[posts.$id] || 0}</span>{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default MyPost;

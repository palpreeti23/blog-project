import React, { useEffect, useState } from "react";
import commentService from "../appwrite/comment";
import { useSelector } from "react-redux";
import { AiOutlineLike, AiOutlineDislike } from "react-icons/ai";

function LikeSection({ post }) {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);
  const [userReaction, setUserReaction] = useState(null);
  const userData = useSelector((state) => state.auth.userData);

  useEffect(() => {
    if (!post?.$id || !userData?.$id) return;
    commentService.likeCount({ postId: post.$id, type: "like" }).then(setLike);
    commentService
      .likeCount({ postId: post.$id, type: "dislike" })
      .then(setDislike);

    commentService
      .getUserReaction({ postId: post.$id, userId: userData.$id })
      .then(setUserReaction);

    console.log("Effect running");
  }, [post?.$id]);

  const react = async (type) => {
    await commentService.toggleLikes({
      postId: post.$id,
      userId: userData.$id,
      type,
    });

    setLike(await commentService.likeCount({ postId: post.$id, type: "like" }));
    setDislike(
      await commentService.likeCount({ postId: post.$id, type: "dislike" }),
    );
    setUserReaction(
      await commentService.getUserReaction({
        postId: post.$id,
        userId: userData.$id,
      }),
    );
  };

  return (
    <div className="flex justify-around md:gap-35 gap-5 text-gray-600 ">
      <button
        className={` cursor-pointer text-xl flex ${userReaction === "like" ? "text-red-500" : ""}`}
        onClick={() => react("like")}
      >
        <AiOutlineLike className="text-2xl" />
        <span className="mx-2"> {like}</span>
      </button>
      <button
        className=" cursor-pointer text-xl flex "
        onClick={() => react("dislike")}
      >
        <AiOutlineDislike className="text-2xl mt-1" />
        <span className="mx-2 mb-1">{dislike}</span>
      </button>
    </div>
  );
}

export default LikeSection;

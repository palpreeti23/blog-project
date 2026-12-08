import React, { useEffect, useState } from "react";
import commentService from "../services/comment";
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
    <div className="flex items-center rounded-xl bg-slate-100 p-1 text-slate-600">
      <button
        aria-label="Like"
        className={`cursor-pointer text-sm font-semibold flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all ${userReaction === "like" ? "bg-white text-brand-600 shadow-sm ring-1 ring-brand-100" : "hover:text-slate-900"}`}
        onClick={() => react("like")}
      >
        <AiOutlineLike className="text-lg" />
        <span className="tabular-nums"> {like}</span>
      </button>
      <span className="mx-0.5 h-5 w-px bg-slate-300"></span>
      <button
        aria-label="Dislike"
        className={`cursor-pointer text-sm font-semibold flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all ${userReaction === "dislike" ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200" : "hover:text-slate-900"}`}
        onClick={() => react("dislike")}
      >
        <AiOutlineDislike className="text-lg" />
        <span className="tabular-nums">{dislike}</span>
      </button>
    </div>
  );
}

export default LikeSection;

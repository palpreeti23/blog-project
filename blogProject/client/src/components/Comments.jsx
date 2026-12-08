import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Input } from "./index";
import commentService from "../services/comment";
import { FaUserCircle } from "react-icons/fa";
import { addComment, deleteComment, setComments } from "../store/CommentSlice";

function Comments() {
  const { register, handleSubmit, reset } = useForm();
  const { slug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const { comments } = useSelector((state) => state.comment);

  useEffect(() => {
    if (slug) {
      if (!slug) return;
      commentService.getComments(slug).then((comment) => {
        if (comment) {
          dispatch(setComments(comment.documents));
        }
      });
    }
  }, [slug]);

  const create = async (data) => {
    const newComment = await commentService.createComment({
      content: data.comment,
      postId: slug,
      userId: userData.$id,
      userName: userData.name,
    });

    if (newComment) {
      dispatch(addComment(newComment));
      reset();
    }
  };

  const deleteCom = (commentId) => {
    commentService.deleteComments(commentId).then((comment) => {
      if (comment) {
        dispatch(deleteComment(comment));
      }
    });
  };

  const timeAgo = (time) => {
    const minute = Math.floor((Date.now() - new Date(time)) / 60000);
    const hour = Math.floor(minute / 60);
    const days = Math.floor(hour / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(weeks / 4);

    if (minute < 1) return "just now";
    if (minute < 60) return `${minute} minute ago`;
    if (hour < 24) return `${hour} hour ago`;
    if (days < 7) return `${days} days ago`;
    if (weeks < 4) return `${weeks} weeks ago`;
    if (months < 12) return `${months} months ago`;
  };

  return (
    <div className="w-full h-auto flex flex-col mt-4 z-30 p-6 md:p-8 bg-white border border-slate-200 rounded-2xl text-slate-600">
      <div className="w-full">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-left text-slate-500 flex">
          <span>COMMENTS</span>
          <span className="mx-1"> ({comments.length})</span>
        </h2>
        <form onSubmit={handleSubmit(create)}>
          <div className="flex h-20 w-full relative">
            <Input
              labelClassName="text-slate-800"
              type="text"
              placeholder="Type your comment"
              className="w-full mt-4 h-12 pr-20 bg-slate-50"
              {...register("comment", { required: true })}
            />
            <button
              type="submit"
              className="bg-brand-600 hover:bg-brand-700 text-white active:bg-brand-800 text-sm font-semibold h-[59%] px-5 py-1 rounded-r-lg absolute right-0 mt-4 cursor-pointer transition-colors"
            >
              Add
            </button>
          </div>
        </form>
      </div>

      <div>
        <ul className="mt-2 divide-y divide-slate-100">
          {comments?.map((comment) => {
            const isAuthor =
              comment && userData ? comment.userId === userData.$id : null;
            return (
              <li
                className="w-full py-4 text-left flex flex-col text-slate-900"
                key={comment.$id}
              >
                <div className="flex justify-between items-start">
                  <div className="flex">
                    <span className="pr-3 pt-0.5 text-slate-300">
                      <FaUserCircle size={32} />
                    </span>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {comment.userName || "unknown"}
                        </span>

                        <span className="text-xs text-slate-400">
                          {timeAgo(comment.$createdAt)}
                        </span>
                      </div>

                      <p className="text-slate-700 mt-1 leading-relaxed">{comment.content}</p>
                    </div>
                  </div>

                  {isAuthor && (
                    <button
                      onClick={() => deleteCom(comment.$id)}
                      className="text-slate-300 hover:text-red-600 text-sm p-2 rounded-full hover:bg-red-50 cursor-pointer transition-colors"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default Comments;

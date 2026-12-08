import React, { useCallback, useEffect, useState } from "react";
import { Input, RTE, Button } from "./index";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import appwriteService from "../services/post";
import { addPost, updatePost } from "../store/PostSlice";
import { FaCloudUploadAlt, FaImage } from "react-icons/fa";
import useCategories from "../hooks/useCategories";

function PostForm({ post }) {
  const [preview, setPreview] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: post?.title || "",
      content: post?.content || "",
      slug: post?.slug || "",
      featuredImage: post?.featuredImage || "",
      category: post?.category || "",
      status: post?.status || "active",
    },
  });

  // Categories come from the API. Once they arrive, select the post's own
  // category again: the <select> had no matching option before that.
  const { categories } = useCategories();
  const category = categories.map((cat) => cat.name);
  useEffect(() => {
    if (categories.length && post?.category) {
      setValue("category", post.category);
    }
  }, [categories, post?.category, setValue]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        content: post.content,
        slug: post.slug,
        featuredImage: post.featuredImage,
        category: post.category,
        status: post.status || "active",
      });
    }
  }, [post, reset]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const create = async (data) => {
    if (!userData) {
      console.log("userdata is not defined");
      return;
    }

    try {
      // EDIT POST
      if (post) {
        let featuredImage = post.featuredImage;

        // Only upload a new image if user selected one
        if (data.image && data.image.length > 0) {
          const file = await appwriteService.uploadfile(data.image[0]);

          if (file) {
            featuredImage = file.$id;

            // Delete old image only after new image is uploaded
            if (post.featuredImage) {
              await appwriteService.deletefile(post.featuredImage);
            }
          }
        }

        const dbPost = await appwriteService.updatePostData(post.$id, {
          ...data,
          featuredImage,
          authorName: userData.name,
        });

        if (dbPost) {
          console.log("Updated post:", dbPost);
          dispatch(updatePost(dbPost));
          navigate(`/post/${dbPost.$id}`);
        }
      }

      // CREATE POST
      else {
        // Extra safety check
        if (!data.image || data.image.length === 0) {
          return;
        }

        const imageFile = data.image[0];
        const file = await appwriteService.uploadfile(imageFile);

        if (file) {
          const fileId = file.$id;

          const dbPost = await appwriteService.createPost({
            ...data,
            featuredImage: fileId,
            userId: userData.$id,
            authorName: userData.name,
          });

          if (dbPost) {
            dispatch(addPost(dbPost));
            navigate(`/post/${dbPost.$id}`);
          }
        }
      }
    } catch (error) {
      console.log("Post error:", error);
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-");
    }

    return "";
  }, []);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), {
          shouldValidate: true,
        });
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [watch, slugTransform, setValue]);

  return (
    <form onSubmit={handleSubmit(create)} className="w-full">
      {/* Page heading */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
            {post ? "Editing" : "New story"}
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mt-2">
            {post ? "Edit your post" : "Write a new post"}
          </h1>
          <p className="text-slate-500 mt-2">
            {post
              ? "Make your changes, then update to publish them."
              : "Share your thoughts, stories and ideas with readers."}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] items-start">
        {/* MAIN: title, slug, content */}
        <section className="rounded-2xl bg-white px-5 pt-3 pb-6 md:px-6 ring-1 ring-slate-200 shadow-sm shadow-slate-900/5">
          <Input
            label="Title"
            labelClassName="text-slate-700"
            type="text"
            placeholder="Enter your title"
            className="w-full font-display text-xl"
            {...register("title", {
              required: "Title is required",
            })}
          />

          {errors.title && (
            <p className="text-red-600 text-sm -mt-3 mb-4">
              {errors.title.message}
            </p>
          )}

          <Input
            label="Slug"
            type="text"
            placeholder="See your slug"
            className="font-mono text-sm text-slate-500 bg-slate-50"
            {...register("slug", {
              required: "Slug is required",
            })}
            onInput={(e) => {
              setValue("slug", slugTransform(e.currentTarget.value), {
                shouldValidate: true,
              });
            }}
          />

          {errors.slug && (
            <p className="text-red-600 text-sm -mt-3 mb-4">{errors.slug.message}</p>
          )}

          <div className="mt-1 overflow-hidden rounded-xl">
            <RTE label="content" name="content" control={control} />
          </div>
        </section>

        {/* SIDEBAR: cover image, category, submit */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-24">
          <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 shadow-sm shadow-slate-900/5">
            <h2 className="text-sm font-semibold text-slate-900">Cover image</h2>
            <p className="text-xs text-slate-500 mt-0.5">Shown on cards and at the top of your post.</p>

            {/* The whole box is the file picker's label, so clicking it opens the picker. */}
            <label
              htmlFor="featured-image"
              className="group relative mt-4 block aspect-16/10 w-full cursor-pointer overflow-hidden rounded-xl"
            >
              {preview || post?.featuredImage ? (
                <>
                  <img
                    src={preview || appwriteService.getFilePreview(post.featuredImage)}
                    alt={post?.title || "Preview"}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-brand-950/0 text-sm font-semibold text-white opacity-0 transition-all group-hover:bg-brand-950/50 group-hover:opacity-100">
                    <FaImage className="mr-2" /> Change image
                  </span>
                </>
              ) : (
                <span className="flex h-full w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand-200 bg-linear-to-br from-brand-50 via-white to-brand-100/60 px-4 text-center transition-colors group-hover:border-brand-400 group-hover:from-brand-100/70">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl text-brand-600 shadow-md shadow-brand-900/10 ring-1 ring-brand-100 transition-transform group-hover:-translate-y-0.5">
                    <FaCloudUploadAlt />
                  </span>
                  <span className="mt-3 text-sm font-semibold text-slate-800">
                    Click to upload a cover
                  </span>
                  <span className="mt-1 text-xs text-slate-500">PNG, JPG, GIF or AVIF, up to 5 MB</span>
                </span>
              )}
            </label>

            {/* IMAGE INPUT (visually hidden; the box above opens it) */}
            <input
              id="featured-image"
              type="file"
              accept="image/jpeg, image/jpg, image/svg+xml, image/png, image/gif, image/avif"
              className="sr-only"
              {...register("image", {
                required: post ? false : "Featured image is required",
              })}
              onChange={handleImageChange}
            />

            {errors.image && (
              <p className="text-red-600 text-sm mt-2">{errors.image.message}</p>
            )}
          </section>

          <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 shadow-sm shadow-slate-900/5">
            {/* CATEGORY */}
            <label htmlFor="category" className="block text-sm font-semibold text-slate-900">
              Category
            </label>

            <select
              id="category"
              className="mt-2 w-full bg-white py-2.5 border border-slate-300 rounded-lg text-base px-3 text-slate-800 shadow-sm shadow-slate-900/5 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 cursor-pointer"
              {...register("category", {
                required: "Category is required",
              })}
            >
              <option value="">Select Category</option>

              {category.map((cat, i) => (
                <option value={cat} key={i}>
                  {cat}
                </option>
              ))}
            </select>

            {errors.category && (
              <p className="text-red-600 text-sm mt-1">
                {errors.category.message}
              </p>
            )}

            {/* BUTTON */}
            <Button
              type="submit"
              bgColor="bg-brand-600 hover:bg-brand-700 active:bg-brand-800"
              className="mt-5 w-full py-3 rounded-xl shadow-md shadow-brand-900/20 cursor-pointer"
            >
              {post ? "Update" : "Submit"}
            </Button>
            <p className="mt-3 text-center text-xs text-slate-400">
              {post ? "Changes go live as soon as you update." : "Your post is published right away."}
            </p>
          </section>
        </aside>
      </div>
    </form>
  );
}

export default PostForm;

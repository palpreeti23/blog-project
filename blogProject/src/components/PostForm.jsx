import React, { useCallback, useEffect, useState } from "react";
import { Input, RTE, Button } from "./index";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import appwriteService from "../appwrite/post";
import { addPost, updatePost } from "../store/PostSlice";
import images from "../img/Gemini_Generated_Image_qtfelgqtfelgqtfe.png";

function PostForm({ post }) {
  const [preview, setPreview] = useState(null);

  const category = [
    "Technology",
    "Travel",
    "Health",
    "Music",
    "Design",
    "Lifestyle",
    "Business",
    "Food",
  ];

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const { register, handleSubmit, watch, setValue, getValues, control, reset } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        content: post?.content || "",
        slug: post?.slug || "",
        featuredImage: post?.featuredImage || "",
        category: post?.category || "",
        status: post?.status || "active",
      },
    });

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        content: post.content,
        slug: post?.slug,
        featuredImage: post.featuredImage,
        category: post?.category,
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
    if (post) {
      const file = data.image[0]
        ? await appwriteService.uploadfile(data.image[0])
        : null;
      if (file) {
        await appwriteService.deletefile(post.featuredImage);
      }
      const dbPost = await appwriteService.updatePostData(post.$id, {
        ...data,
        featuredImage: file?.$id,
        authorName: userData.name,
      });
      if (dbPost) {
        dispatch(updatePost(dbPost));
        navigate(`/post/${dbPost.$id}`);
      }
    } else {
      const image = data.image[0];
      const file = await appwriteService.uploadfile(image);
      if (file) {
        const fileId = file.$id;
        data.featuredImage = fileId;
        const dbPost = await appwriteService.createPost({
          ...data,
          userId: userData.$id,
          authorName: userData.name,
        });

        if (dbPost) {
          dispatch(addPost(dbPost));
          navigate(`/post/${dbPost.$id}`);
        }
      }
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-");

    return "";
  });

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
    <form
      onSubmit={handleSubmit(create)}
      className="w-full h-auto bg-gray-50 rounded px-6 py-5"
    >
      <div className="flex flex-wrap gap-6">
        {/* Left Section - 2/3 */}
        <div className="md:w-[calc(66.666%-12px)] w-full">
          <div className="w-full max-w-3xl mx-auto">
            <Input
              label="Title"
              labelClassName="text-gray-800"
              type="text"
              placeholder="Enter your title"
              className="bg-white w-full"
              {...register("title", { required: true })}
            />

            <Input
              label="Slug"
              type="text"
              placeholder="See your slug"
              className="bg-white"
              {...register("slug", { required: true })}
              onInput={(e) => {
                setValue("slug", slugTransform(e.currentTarget.value), {
                  shouldValidate: true,
                });
              }}
            />

            <div className="shadow-lg shadow-gray-400">
              <RTE label="content" name="content" control={control} />
            </div>
          </div>
        </div>

        {/* Right Section - 1/3 */}
        <div className="md:w-[calc(33.333%-12px)] w-full">
          <div className="w-full max-w-md mx-auto flex flex-col items-center">
            <div className="w-full h-50 my-4 md:my-0">
              {post ? (
                <img
                  src={appwriteService.getFilePreview(post.featuredImage)}
                  className="rounded-lg w-full h-full object-cover"
                  alt={post.title}
                />
              ) : (
                <img
                  src={preview || images}
                  alt="Preview"
                  className="h-full w-full rounded-lg object-cover"
                />
              )}
            </div>

            <Input
              label="image"
              type="file"
              accept="image/jpeg, image/jpg, image/svg+xml, image/png, image/gif, image/avif"
              placeholder="add your image"
              className="my-2 w-full bg-white"
              {...register("image", { required: true })}
              onChange={handleImageChange}
            />

            <div className="flex flex-col w-full">
              <label htmlFor="category" className="px-2">
                Category
              </label>

              <select
                id="category"
                className="my-2 w-full bg-white py-3 border border-gray-700 rounded-xl text-lg px-3 text-gray-700"
                {...register("category", { required: true })}
              >
                <option value="">Select Category</option>

                {category.map((cat, i) => (
                  <option value={cat} key={i}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="submit"
              bgColor={
                post
                  ? "bg-green-500 hover:bg-green-700 active:bg-green-800"
                  : "bg-blue-400 hover:bg-blue-600 active:bg-blue-800"
              }
              className="mt-2 cursor-pointer"
            >
              {post ? "Update" : "Submit"}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
export default PostForm;

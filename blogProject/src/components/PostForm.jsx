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
      className="w-full h-auto bg-gray-50 rounded"
    >
      <div className="flex flex-wrap ">
        <div className="md:w-2/3 w-full pb-5 pl-2 ">
          <div className="w-[75%] mx-auto mt-5 ">
            <Input
              label="Title"
              labelClassName="text-gray-800 "
              type="text"
              placeholder="Enter your title"
              className="bg-white w-1/2 "
              {...register("title", { required: true })}
            />

            <Input
              label="Slug"
              type="text"
              placeholder="See your slug"
              className="bg-white "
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

        <div className="md:w-1/3 w-[75%] mx-auto pr-5 flex flex-col items-center ">
          <div className="md:w-full h-50 md:my-7 mt-4 md:mt-0 ">
            {post ? (
              <img
                src={appwriteService.getFilePreview(post.featuredImage)}
                className="rounded-lg w-full h-50"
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
            accept="image/jpeg, image/jpg, imag/svg, image/png, image/gif, image/avif"
            placeholder="add your image"
            className="my-1 w-2/3 bg-white"
            {...register("image", { required: true })}
            onChange={handleImageChange}
          />

          <div className="flex flex-col w-full">
            <label htmlFor="" className="px-2">
              Category
            </label>
            <select
              className="my-1 w-full bg-white py-3 border border-gray-700 rounded-xl text-lg px-3 text-gray-700"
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
                : "bg-blue-400  hover:bg-blue-600 active:bg-blue-800"
            }
            className=""
          >
            {post ? "Update" : "Submit"}
          </Button>
        </div>
      </div>
    </form>
  );
}
export default PostForm;

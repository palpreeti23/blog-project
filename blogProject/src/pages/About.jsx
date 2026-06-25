import React from "react";
import { Link } from "react-router-dom";
import about from "../img/about2.png";
import {
  HiOutlineDocumentText,
  HiOutlineCollection,
  HiOutlineUsers,
} from "react-icons/hi";

function About() {
  return (
    <div className="flex justify-center flex-col my-8 w-full ">
      <div className="w-full md:flex-row flex flex-col">
        <div className="md:w-1/3 w-2/3 flex flex-col mt-15 md:ml-20 mx-auto">
          <h2 className="font-semibold text-2xl md:text-4xl py-3">
            About Blog
          </h2>
          <p className="text-gray-700 text-lg ">
            Blog is a platform for writers and readers to share knowledge,
            ideas, and experiences. Our goal is to build a community of
            passionate people who love to write and explore new perspectives.
          </p>
        </div>
        <div className="md:w-2/3 md:ml-8 mx-auto">
          <img
            src={about}
            alt="image"
            className="w-150 h-85 object-cover rounded"
          />
        </div>
      </div>
      <ul className="flex justify-start gap-8 mx-8 md:mt-0 mt-5">
        <li className="flex flex-col items-center">
          <HiOutlineDocumentText className="text-purple-700 bg-gray-100 p-2 rounded-2xl text-4xl mb-2" />
          <h3 className="text-xl "> Quality Content</h3>
          <p className="text-gray-700 w-2/3 text-center pt-1">
            {" "}
            Well researched and insightful articles.
          </p>
        </li>
        <li className="flex flex-col items-center">
          <HiOutlineCollection className="text-purple-700 bg-gray-100 p-2 rounded-2xl text-4xl mb-2" />
          <h3 className="text-xl "> Diverse Topics</h3>
          <p className="text-gray-700 w-2/3 text-center pt-1">
            {" "}
            Explore a wide range of categories.
          </p>
        </li>
        <li className="flex flex-col items-center">
          <HiOutlineUsers className="text-purple-700 bg-gray-100 p-2 rounded-2xl text-4xl mb-2" />
          <h3 className="text-xl "> Community Driven</h3>
          <p className="text-gray-700 w-2/3 text-center pt-1">
            {" "}
            Built for writers and readers like you.
          </p>
        </li>
      </ul>
    </div>
  );
}

export default About;

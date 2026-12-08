import React from "react";
import about from "../assets/about.png";
import {
  HiOutlineDocumentText,
  HiOutlineCollection,
  HiOutlineUsers,
} from "react-icons/hi";

function About() {
  return (
    <div className="page-container flex justify-center flex-col py-16 md:py-24">
      <div className="w-full md:flex-row flex flex-col items-center gap-12">
        <div className="md:w-5/12 w-full flex flex-col">
          <h2 className="font-display font-semibold text-4xl md:text-6xl tracking-tight text-slate-900 pb-6">
            About Blog
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Blog is a platform for writers and readers to share knowledge,
            ideas, and experiences. Our goal is to build a community of
            passionate people who love to write and explore new perspectives.
          </p>
        </div>
        <div className="md:w-7/12 w-full">
          <img
            src={about}
            alt="image"
            className="w-full h-80 md:h-[28rem] object-cover rounded-3xl shadow-2xl shadow-slate-900/10"
          />
        </div>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
        <li className="flex flex-col items-start bg-white border border-slate-200 rounded-2xl p-8 transition-shadow hover:shadow-lg hover:shadow-slate-900/5">
          <HiOutlineDocumentText className="text-brand-600 bg-brand-50 p-2.5 rounded-xl text-5xl mb-6" />
          <h3 className="font-display text-xl font-semibold text-slate-900"> Quality Content</h3>
          <p className="text-slate-500 pt-2 leading-relaxed">
            {" "}
            Well researched and insightful articles.
          </p>
        </li>
        <li className="flex flex-col items-start bg-white border border-slate-200 rounded-2xl p-8 transition-shadow hover:shadow-lg hover:shadow-slate-900/5">
          <HiOutlineCollection className="text-brand-600 bg-brand-50 p-2.5 rounded-xl text-5xl mb-6" />
          <h3 className="font-display text-xl font-semibold text-slate-900"> Diverse Topics</h3>
          <p className="text-slate-500 pt-2 leading-relaxed">
            {" "}
            Explore a wide range of categories.
          </p>
        </li>
        <li className="flex flex-col items-start bg-white border border-slate-200 rounded-2xl p-8 transition-shadow hover:shadow-lg hover:shadow-slate-900/5">
          <HiOutlineUsers className="text-brand-600 bg-brand-50 p-2.5 rounded-xl text-5xl mb-6" />
          <h3 className="font-display text-xl font-semibold text-slate-900"> Community Driven</h3>
          <p className="text-slate-500 pt-2 leading-relaxed">
            {" "}
            Built for writers and readers like you.
          </p>
        </li>
      </ul>
    </div>
  );
}

export default About;

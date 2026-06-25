import React from "react";
import { Container, MyPost } from "../components";
import { Outlet } from "react-router-dom";

function You() {
  return (
    <div className="w-full h-auto rounded-xl">
      <MyPost />
    </div>
  );
}

export default You;

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store from "./store/store";
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import AllPosts from "./pages/AllPosts";
import Category from "./pages/Category.jsx";
import Post from "./pages/Post";
import { AuthLayout } from "./components";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import You from "./pages/You";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import Layout from "./Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          {
            index: true,
            element: (
              <AuthLayout authentication>
                <Home />
              </AuthLayout>
            ),
          },
        ],
      },
      {
        path: "/login",
        element: (
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        ),
      },
      {
        path: "/signup",
        element: (
          <AuthLayout authentication={false}>
            <Signup />
          </AuthLayout>
        ),
      },
      {
        path: "/all-posts",
        element: (
          <AuthLayout authentication>
            <AllPosts />
          </AuthLayout>
        ),
      },
      {
        path: "/category",
        element: (
          <AuthLayout authentication>
            <Category />
          </AuthLayout>
        ),
      },
      {
        path: "/about",
        element: (
          <AuthLayout authentication>
            <About />
          </AuthLayout>
        ),
      },
      {
        path: "/you",
        element: (
          <AuthLayout authentication>
            <You />
          </AuthLayout>
        ),
      },
      {
        path: "/you/create-post",
        element: (
          <AuthLayout authentication>
            <CreatePost />
          </AuthLayout>
        ),
      },
      {
        path: "/edit-post/:slug",
        element: (
          <AuthLayout authentication>
            <EditPost />
          </AuthLayout>
        ),
      },
      {
        path: "/post/:slug",
        element: <Post />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
    {/* <App /> */}
  </Provider>,
);

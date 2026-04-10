import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import { lazy } from "react";
import Signup from "../pages/Signup";
import axios from "axios";
// import Home from "../pages/Home";
let Home = lazy(() => import("../pages/Home"));
import NotFound from "../pages/NotFound";
import LandingPage from "../pages/LandingPage";
import Students from "../pages/Students";
import Colleges from "../pages/Colleges";
import JobRoles from "../pages/JobRoles";
import Companies from "../pages/Companies";
import AllUsers from "../pages/AllUsers";
import Profile from "../pages/Profile";

export let routes = createBrowserRouter([
  {
    path: "/",
    element: <Login></Login>,
    loader: async () =>
      axios.get("http://localhost:8080/users").then((res) => res.data),
    hydrateFallbackElement: <div>Loading...</div>,
  },
  {
    path: "/signup",
    element: <Signup></Signup>,
  },
  {
    path: "/home",
    element: <Home></Home>,
    children: [
      {
        path: "/home",
        element: <LandingPage />,
      },
      {
        path: "/home/students",
        element: <Students />,
      },
      {
        path: "/home/colleges",
        element: <Colleges />,
      },
      {
        path: "/home/jobroles",
        element: <JobRoles />,
      },
      {
        path: "/home/companies",
        element: <Companies />,
      },
      {
        path: "/home/allusers",
        element: <AllUsers />,
      },
      {
        path: "/home/profile",
        element: <Profile />,
      },
    ],
  },
  {
    path: "/*",
    element: <NotFound></NotFound>,
  },
]);

import { createBrowserRouter } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Error from "../pages/Error";
import Signup from "../pages/Signup";
import Navbar from "../components/Navbar";
import About from "../pages/About";



export const router = createBrowserRouter([
  {
    element: <ProtectedRoutes />,
    children: [
      {
        path: "/",
        element: <Home />,
        // errorElement: <Error />,
      },
    //   {
    //     path: "/post",
    //     element: <Post />,
    //     errorElement: <Error />,
    //   },
    //   {
    //     path: "/profile",
    //     element: <Profile />,
    //     errorElement: <Error />,
    //   },
    //   {
   
    ],
  },

 {
    path: "/navbar",
    element: <Navbar />,
    errorElement: <Error />,
  },
   {
    path: "/about",
    element: <About />,
    errorElement: <Error />,
  },

//   Onboarding Routes
  {
    path: "/login",
    element: <Login />,
    errorElement: <Error />,
  },
  {
    path: "/signup",
    element: <Signup />,
    errorElement: <Error />,
  },
]);

export default router;

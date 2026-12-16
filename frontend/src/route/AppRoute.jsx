
import { createBrowserRouter } from "react-router-dom";

// Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyOTP from "../pages/auth/VerifyOTP";
// import StudentDashboard from "../pages/dashboard/student/StudentDashboard";
import RecruiterDashboard from "../pages/dashboard/recruiter/RecruiterDashboard";

// Protection
import ProtectedRoutes from "../components/ProtectedRoutes/ProtectedRoutes";

// Layouts
import StudentLayout from "../layouts/StudentLayout";
import RecruiterLayout from "../layouts/RecruiterLayout";

const router = createBrowserRouter([
  // Public routes
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/register-otp",
    element: <VerifyOTP />,
  },{
    path: "student/dashboard",
    element: <StudentLayout />
  },


  // // Student routes
  // {
  //   element: <ProtectedRoutes allowedRoles={["student"]} />,
  //   children: [
  //     {
  //       path: "/student",
  //       element: <StudentLayout />,
  //       children: [
  //         {
  //           path: "dashboard",
  //           element: <StudentDashboard />,
  //         },
  //       ],
  //     },
  //   ],
  // },

  // Recruiter routes
  {
    element: <ProtectedRoutes allowedRoles={["recruiter"]} />,
    children: [
      {
        path: "/recruiter",
        element: <RecruiterLayout />,
        children: [
          {
            path: "dashboard",
            element: <RecruiterDashboard />,
          },
        ],
      },
    ],
  },
]);

export default router;

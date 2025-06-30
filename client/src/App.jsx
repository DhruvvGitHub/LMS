import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/shared/Navbar";
import Login from "./pages/Login";
import HeroSection from "./pages/student/HeroSection";
import MainLayout from "./layout/MainLayout";
import Courses from "./pages/student/Courses";
import MyLearning from "./pages/student/MyLearning";
import Profile from "./pages/student/Profile";
import CreateCourse from "./pages/admin/course/CreateCourse";
import Sidebar from "./pages/admin/lecture/Sidebar";
import Dashboard from "./pages/admin/Dashboard";
import CourseTable from "./pages/admin/course/CourseTable";
import EditCourse from "./pages/admin/course/EditCourse";
import CreateLecture from "./pages/admin/lecture/CreateLecture";
import EditLecture from "./pages/admin/lecture/EditLecture";
import CourseDetails from "./pages/student/CourseDetails";
import CourseProgress from "./pages/student/CourseProgress";
import SearchPage from "./pages/student/SearchPage";

function App() {
  const appRouter = createBrowserRouter([
    {
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: (
            <>
              <HeroSection />
              <Courses />
            </>
          ),
        },
        { path: "login", element: <Login /> },
        {
          path: "my-learnings",
          element: <MyLearning />
        },
        {
          path: "/profile",
          element: <Profile />
        },
        {
          path: "/course/search",
          element: <SearchPage />
        },
        {
          path: "/course-detail/:id",
          element: <CourseDetails />
        },
        {
          path: "/course-progress/:id",
          element: <CourseProgress />
        },
        // admin routes start from here 
        {
          path: "admin",
          element: <Sidebar />,
          children: [
            {
              path: "dashboard",
              element: <Dashboard />
            },
            {
              path: "courses",
              element: <CourseTable />
            },
            {
              path: "courses/create",
              element: <CreateCourse />
            },
            {
              path: "courses/:id",
              element: <EditCourse />
            },
            {
              path: "courses/:id/lectures",
              element: <CreateLecture />
            },
            {
              path: "courses/:id/lectures/:lectureId",
              element: <EditLecture />
            },
          ]
        }
      ],
    },
  ]);

  return (
    <div>
      
      <RouterProvider router={appRouter} />
    </div>
  );
}

export default App;

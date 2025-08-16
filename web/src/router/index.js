import { createBrowserRouter, Navigate } from "react-router-dom";
import Manager from "../views/Manager";
import Home from "../views/Home";
import Admin from "../views/Admin";
import Teacher from "../views/Teacher";
import Essay from "../views/Essay";
import Project from "../views/Project";
import Course from "../views/Course";
import CourseInfo from "../views/CourseInfo";
import ProjectInfo from "../views/ProjectInfo";
import EssayInfo from "../views/EssayInfo";
import Statistics from "../views/Statistics";
import Login from "../views/Login";
import Register from "../views/Register";
import NotFound from "../views/NotFound";

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/manager/home" replace /> },
  {
    path: "/manager",
    element: <Manager />,
    children: [
      { path: "home", element: <Home />, meta: { name: "主页" } },
      { path: "admin", element: <Admin />, meta: { name: "管理员信息" } },
      { path: "teacher", element: <Teacher />, meta: { name: "老师信息" } },
      { path: "essay", element: <Essay />, meta: { name: "发表论文" } },
      { path: "project", element: <Project />, meta: { name: "承担项目" } },
      { path: "course", element: <Course />, meta: { name: "主讲课程" } },
      {
        path: "courseInfo",
        element: <CourseInfo />,
        meta: { name: "课程信息" },
      },
      {
        path: "projectInfo",
        element: <ProjectInfo />,
        meta: { name: "项目信息" },
      },
      { path: "essayInfo", element: <EssayInfo />, meta: { name: "论文信息" } },
      {
        path: "statistics",
        element: <Statistics />,
        meta: { name: "查询统计" },
      },
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/notFound", element: <NotFound /> },
  { path: "*", element: <Navigate to="/notFound" replace /> },
]);

export default router;

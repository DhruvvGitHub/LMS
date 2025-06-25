import { ChartNoAxesCombined, GraduationCap } from "lucide-react";
import React from "react";
import { Link, Outlet } from "react-router-dom";

const Sidebar = () => {
  return (
    <>
    <div className="w-full flex-1 hidden md:flex ">
      <div className="w-[25%] flex flex-col gap-6 py-8 border-r border-gray-400 dark:border-gray-200">
        <Link to="dashboard" className="flex gap-2 !text-black">
          <ChartNoAxesCombined />
          Dashboard
        </Link>
        <Link to="courses" className="flex gap-2 !text-black">
          <GraduationCap />
          Courses
        </Link>
      </div>
     <div className="px-4 py-8 w-[75%]">
        <Outlet />
      </div>
    </div>
    </>
  );
};

export default Sidebar;

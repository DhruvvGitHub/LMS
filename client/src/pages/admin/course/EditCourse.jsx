import { Button } from "@/components/ui/button";
import React from "react";
import { Link, useParams } from "react-router-dom";
import CourseTab from "./CourseTab";

const EditCourse = () => {
  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium">Add information of course below</h2>
        <Button variant="outline">
          <Link
            to="lectures"
            className="bg-gradient-to-r from-purple-500 via-black to-pink-500 bg-clip-text text-transparent"
          >
            Go to lectures
          </Link>
        </Button>
      </div>
      <div>
        <CourseTab />
      </div>
    </div>
  );
};

export default EditCourse;

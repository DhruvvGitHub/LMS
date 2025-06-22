import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { toast } from "sonner";

const HeroSection = () => {

  const [searchCourse, setsearchCourse] = useState("")

  const searchCourseHandler = () => {
    if (searchCourse.trim() === "") {
      toast.error("Please eneter something to search a course")
    }
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col gap-2 mt-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 bg-clip-text text-transparent text-center dark:from-purple-500 dark:via-zinc-200 dark:to-pink-600">
          Learn Smarter. Not Harder.
        </h1>
        <p className="text-center text-xl dark:text-white">
          Master industry-relevant skills with engaging, structured, and
          hands-on content.
        </p>
      </div>
      <div className="flex items-center">
        <Input onChange={(e) => setsearchCourse(e.target.vlaue)} placeholder="Search latest courses" className="w-2xs sm:w-sm md:w-lg rounded-r-none border-r-0 outline-none dark:bg-zinc-600 focus:outline-none focus:ring-0 focus:border-none" />
        <Button onClick={searchCourseHandler} variant="outline" className="bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 text-white hover:text-white">Search</Button>
      </div>
      <div>
        <Button variant="outline" className="mt-4 bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 text-white hover:text-white">Explore All Courses</Button>
      </div>
    </div>
  );
};

export default HeroSection;

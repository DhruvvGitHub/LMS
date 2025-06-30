import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const HeroSection = () => {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState("")

  const searchQueryHandler = (e) => {
    e.preventDefault()
    if (searchQuery.trim() === "") {
      toast.error("Please enter something to search a course")
    } else {
      navigate(`/course/search?query=${searchQuery}`)
    }
    setSearchQuery("")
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
        <Input onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search latest courses" className="w-2xs py-2 sm:w-sm md:w-lg rounded-r-none border-r-0 outline-none dark:bg-zinc-600 focus:outline-none focus:ring-0 focus:border-none" />
        <Button onClick={searchQueryHandler} variant="custom" className="!rounded-l-none">Search</Button>
      </div>
      <div>
        <Button onClick={() => navigate(`/course/search?query`)} variant="custom">Explore All Courses</Button>
      </div>
    </div>
  );
};

export default HeroSection;

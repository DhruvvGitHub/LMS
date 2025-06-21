import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";

const HeroSection = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 bg-clip-text text-transparent text-center">
          Learn Smarter. Not Harder.
        </h1>
        <p className="text-center text-xl dark:text-white">
          Master industry-relevant skills with engaging, structured, and
          hands-on content.
        </p>
      </div>
      <div className="flex items-center">
        <Input placeholder="Search latest courses" className="rounded-r-none border-r-0 outline-none" />
        <Button variant="outline" className="bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 text-white">Search</Button>
      </div>
    </div>
  );
};

export default HeroSection;

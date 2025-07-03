import React, { useState } from "react";
import Filter from "./Filter";
import SearchResult from "./SearchResult";
import { useGetSearchCourseQuery } from "@/features/api/courseApi";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearchParams } from "react-router-dom";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query");

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortByPrice, setSortByPrice] = useState("");

  const { data, isLoading, error } = useGetSearchCourseQuery({
    searchQuery: query,
    categories: selectedCategories,
    sortByPrice,
  });
  if (error) {
    console.log(error);
  }

  const isEmpty = !isLoading && data?.courses.length === 0;

  const handleFilterChange = (categories, price) => {
    setSelectedCategories(categories);
    setSortByPrice(price);
  };

  return (
    <div>
      <div className="mt-2">
        {query ? (
          <h2 className="text-zinc-500 text-xl">
            "Showing results for{" "}
            <span className="text-zinc-800">"{query}"</span>"
          </h2>
        ) : (
          <h2 className="text-zinc-500 text-xl">Showing all results</h2>
        )}
      </div>
      <div className="flex justify-between my-8">
        <div>
          <Filter handleFilterChange={handleFilterChange} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 justify-center mx-auto">
          {isLoading ? (
            <CourseSkeleton />
          ) : isEmpty ? (
            <CourseNotFound />
          ) : (
            data?.courses?.map((course, index) => (
              <SearchResult key={index} course={course} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;

const CourseSkeleton = () => {
  return (
    <div className="bg-white shadow-md hover:shadow-lg transition-shadow rounded-lg overflow-hidden">
      <Skeleton className="w-full h-36" />
      <div className="px-5 py-4 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-4 w-20" />
          </div>
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="h-4 w-1/4" />
      </div>
    </div>
  );
};

const CourseNotFound = () => {
  return (
    <div className="col-span-full">
      <h2 className="text-center text-lg text-zinc-500 mx-auto">We are working to bring courses of your interests soon!</h2>
    </div>
  )
};
import React, { useState } from 'react'
import { Skeleton } from "@/components/ui/skeleton"
import Course from './Course'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { useLoadUserQuery } from '@/features/api/authApi'

const MyLearning = () => {

    // const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
    const {data, isLoading} = useLoadUserQuery()
    const myLearning = data?.user?.enrolledCourses
    console.log(data?.user?.enrolledCourses);
  return (
    <div className='w-full'>
        <h2 className='text-xl md:text-2xl font-semibold mt-4 mb-2'>All your purchased courses</h2>
        <div className='w-full mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4'>
            {
                isLoading ? Array.from({length:8}).map((_, index) => (
                    <MyLearningSkeleton key={index} />
                ) )  : myLearning.length === 0 ? 
                    <div className='w-full col-span-full mt-8 flex flex-col items-center'>
                <p className='text-center text-lg md:text-xl lg:text-2xl text-zinc-500'>You are not enrolled in any course</p>
                <Button onClick={()=> navigate("/")} variant="outline" className="w-fit mt-4 bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 text-white hover:text-white">Explore All Courses</Button>
                    </div>
             : (
                     myLearning.map((course, index) => (
                    <Course key={index} course={course} buttonText="Continue course" />
                )
                ))
            }
        </div>
    </div>
  )
}

export default MyLearning


const MyLearningSkeleton = () => {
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
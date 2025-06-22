import { Card, CardContent } from '@/components/ui/card'
import React from 'react'
import { Badge } from "@/components/ui/badge"
import { Button } from '@/components/ui/button'

const Course = ({buttonText}) => {
  return (
    <div className='cursor-pointer'>
        <Card className="p-0 pb-4 overflow-hidde">
            <img src="https://img-c.udemycdn.com/course/240x135/6375895_c850_2.jpg" alt="" />
            <CardContent>
                <div className='flex flex-col gap-4'>
                                <div>
                <h2 className='text-lg font-semibold truncate'>Complete 100 hours web development bootcamp</h2>
            </div>
            <div className='flex flex-col gap-1'>
                <div className='flex items-center justify-between'>
                    <h5 className='text-md text-zinc-500'>By Instructor name</h5>
                <Badge>Intermediate</Badge>
                </div>
                <div className='flex gap-2'>
                    <p className='text-lg font-medium text-zinc-500 line-through'>₹3000</p>
                    <p className='text-lg font-medium'>₹999</p>
                </div>
            </div>
            <Button variant="outline" className="w-fit bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 text-white hover:text-white">{buttonText}</Button>
                </div>
        </CardContent>
        </Card>
    </div>
  )
}

export default Course
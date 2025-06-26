import React from 'react'
import LectureTab from './LectureTab'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

const EditLecture = () => {
  return (
    <div className='flex flex-col gap-4'>
        <div className='flex items-center gap-2'>
            <Button variant="outline" className="!rounded-3xl">
                <ArrowLeft />
            </Button>
                <h2 className='text-xl font-medium'>Update your lecture</h2>
        </div>
        <LectureTab />
    </div>
  )
}

export default EditLecture
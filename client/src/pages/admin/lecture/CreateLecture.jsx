import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PulseLoader } from "react-spinners";
import { useCreateCourseMutation, useCreateLectureMutation, useGetCourseLectureQuery } from "@/features/api/courseApi";
import { toast } from "sonner";
import Lecture from "./Lecture";

const CreateLecture = () => {
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.id;

  const [title, setTitle] = useState("")

  const [createLecture, {data, isLoading, error}] = useCreateLectureMutation()
  const {data:lectureData, error:lectureError, isLoading:lectureLoading, refetch} = useGetCourseLectureQuery(courseId)

  const createLectureHandler = async (e) => {
    e.preventDefault()
    const result = await createLecture({title, courseId})
    console.log(result);
    if(result.data.success) {
        toast.success(result.data.message)
    } if(error) {
        toast.error(result.error.data.message)
    }

    refetch()
  }

  return (
    <div>
      <div>
        <h2 className="text-xl font-medium">
          Create a new lelcture by filling the follwing details
        </h2>
      </div>
      <div>
        <form action="" className="flex flex-col gap-4 mt-4">
          <div>
            <Label className="text-lg">Lecture Title</Label>
            <Input onChange={(e) => setTitle(e.target.value)} type="text" name="title" />
          </div>
          <div className="mt-4 flex gap-4">
            <Button
              onClick={() => navigate(`/admin/courses/${courseId}`)}
              variant="outline"
            >
              Cancel
            </Button>

            <Button onClick={createLectureHandler} variant="custom">
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <PulseLoader size="12px" color="white" />
                  <h5>Please wait</h5>
                </div>
              ) : (
                "Create"
              )}
            </Button>
          </div>
        </form>
      </div>
      <h3 className="mt-6 mb-2 text-xl font-medium">Existing Lectures</h3>
      <div className="flex flex-col gap-2">
        {
            lectureLoading ? "Loading lectures" : lectureError ? <p className="text-lg text-red-400">Failed to load lectures</p> : lectureData?.lectures?.length === 0 ? <p>No lectures created yet.</p> : (
                lectureData?.lectures?.map((lecture, index) => (
                    <Lecture key={lecture._id} lecture={lecture} courseId={courseId} index={index} />
                ))
            )
        }
      </div>
    </div>
  );
};

export default CreateLecture;

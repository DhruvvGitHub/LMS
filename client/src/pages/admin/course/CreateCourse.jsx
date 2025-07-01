import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PulseLoader } from "react-spinners";
import { useCreateCourseMutation } from "@/features/api/courseApi";
import { toast } from "sonner";

const CreateCourse = () => {
  const navigate = useNavigate();
  const loading = false;

  const [createCourse, { data, isLoading, error, isSuccess }] =
    useCreateCourseMutation();

  const [input, setInput] = useState({
    title: "",
    category: "",
  });
  const changeInputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const createCourseHandler = async (e) => {
    e.preventDefault();
    console.log(input);
    const result = await createCourse({
      title: input.title,
      category: input.category.toLowerCase(),
    });
    console.log(result);
    if ("data" in result && result.data.success) {
      toast.success(result.data.message);
      navigate("/admin/courses")
      // optionally reset form or navigate
    } else if ("error" in result) {
      toast.error(result.error?.data?.message || "Something went wrong");
    }
  };

  return (
    <div>
      <div>
        <h2 className="text-xl font-medium">
          Create a new course by filling the follwing details
        </h2>
      </div>
      <div>
        <form action="" className="flex flex-col gap-4 mt-4">
          <div>
            <Label className="text-lg">Course Title</Label>
            <Input
              onChange={changeInputHandler}
              type="text"
              value={input.title}
              name="title"
            />
          </div>
          <div>
            <Label className="text-lg">Select a category</Label>
            <Select
              onValueChange={(value) => setInput({ ...input, category: value })}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Web Development">Web Development</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Programming">Programming</SelectItem>
                <SelectItem value="AI">AI</SelectItem>
                <SelectItem value="Mobile Development">Mobile Development</SelectItem>
                <SelectItem value="Cloud Computing">Cloud Computing</SelectItem>
                <SelectItem value="DevOps">DevOps</SelectItem>
                <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                <SelectItem value="Blockchain">Blockchain</SelectItem>
                <SelectItem value="Game Development">Game Development</SelectItem>
                <SelectItem value="Database">Database</SelectItem>
                <SelectItem value="Machine Learning">Machine Learning</SelectItem>
                <SelectItem value="UI/UX Design">UI/UX Design</SelectItem>
                <SelectItem value="Internet of Things">Internet of Things</SelectItem>
                <SelectItem value="AR/VR">AR/VR</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="mt-4 flex gap-4">
            <Button onClick={() => navigate(-1)} variant="outline">
              Cancel
            </Button>
            <Button onClick={createCourseHandler} variant="custom">
              {loading ? (
                <div className="flex items-center gap-2">
                  <PulseLoader size="12" color="white" />
                  <h5>Please wait</h5>
                </div>
              ) : (
                "Create"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;

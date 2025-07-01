import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useEffect, useState } from "react";
import { PulseLoader } from "react-spinners";
import { useNavigate, useParams } from "react-router-dom";
import {
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,
} from "@/features/api/courseApi";
import { toast } from "sonner";
import LoadingScreen from "@/components/loader/LoadingScreen";

const CourseTab = () => {
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.id;
  const isPublished = true;

  const [editCourse, { data, isLoading, error, isSuccess }] =
    useEditCourseMutation();

  const {
    data: courseByIdData,
    isLoading: courseByIdLoading,
    refetch,
  } = useGetCourseByIdQuery(courseId);

  const [publishCourse] = usePublishCourseMutation();

  const [previewThumbnail, setPreviewThumbnail] = useState(null);

  const [input, setInput] = useState({
    title: "",
    subtitle: "",
    description: "",
    category: "",
    difficultyLevel: "",
    originalPrice: "",
    sellingPrice: "",
    courseThumbnail: "",
  });

  const changeInputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeSelectHandler = (name, value) => {
    setInput({ ...input, [name]: value });
  };

  const changeThumbnailHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      setInput({ ...input, courseThumbnail: file });
      const fileReader = new FileReader();
      fileReader.onloadend = () => {
        setPreviewThumbnail(fileReader.result);
      };
      fileReader.readAsDataURL(file);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", input.title);
    formData.append("subtitle", input.subtitle);
    formData.append("description", input.description);
    formData.append("category", input.category.toLowerCase());
    formData.append("difficultyLevel", input.difficultyLevel);
    formData.append("originalPrice", input.originalPrice);
    formData.append("sellingPrice", input.sellingPrice);
    formData.append("courseThumbnail", input.courseThumbnail);
    const result = await editCourse({ formData, courseId });

    navigate("/admin/courses");

    if (result?.data?.success) {
      toast.success(data?.message || "Course updated successfully");
    } else {
      toast.error(error?.data?.message || "Could not update course");
    }
  };

  const publishStatusHandler = async (action) => {
    try {
      const res = await publishCourse({ courseId, publishStatus: action });
      if (res.data) {
        refetch();
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const course = courseByIdData?.course;
  useEffect(() => {
    if (course) {
      setInput({
        title: course.title,
        subtitle: course.subtitle,
        description: course.description,
        category: course.category,
        difficultyLevel: course.difficultyLevel,
        originalPrice: course.originalPrice,
        sellingPrice: course.sellingPrice,
        courseThumbnail: course.courseThumbnail,
      });
    }
  }, [course]);

  return (
    <div>
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-baseline justify-between">
          <div>
            <CardTitle>Update Course Information</CardTitle>
            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline">Remove Course</Button>
            <Button
            disabled={courseByIdData?.course?.lectures.length === 0}
              onClick={() =>
                publishStatusHandler(
                  courseByIdData?.course?.isPublished ? "false" : "true"
                )
              }
            >
              {courseByIdData?.course?.isPublished ? "Unpublish" : "Publish"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={submitHandler} action="">
            <div className="flex flex-col gap-4">
              <div>
                <Label className="text-lg">Title</Label>
                <Input
                  type="text"
                  value={input.title}
                  onChange={changeInputHandler}
                  name="title"
                  placeholder="Ex. Complete Full Stack Java Course"
                />
              </div>
              <div>
                <Label className="text-lg">Subtitle</Label>
                <Input
                  type="text"
                  value={input.subtitle}
                  onChange={changeInputHandler}
                  name="subtitle"
                  placeholder="Ex. Become a fullstack java engineer in 6 months"
                />
              </div>
              <div>
                <Label className="text-lg">Description</Label>
                <Textarea
                  type="text"
                  value={input.description}
                  onChange={changeInputHandler}
                  name="description"
                />
              </div>
              <div className="flex flex-col gap-4 sm:items-center sm:flex-row sm:gap-10">
                <div>
                  <Label className="text-lg">Category</Label>
                  <Select
                    value={input.category}
                    onValueChange={(value) =>
                      changeSelectHandler("category", value)
                    }
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Web Development">
                        Web Development
                      </SelectItem>
                      <SelectItem value="Data Science">Data Science</SelectItem>
                      <SelectItem value="Programming">Programming</SelectItem>
                      <SelectItem value="ai">AI</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-lg">Difficulty Level</Label>
                  <Select
                    value={input.difficultyLevel}
                    onValueChange={(value) =>
                      changeSelectHandler("difficultyLevel", value)
                    }
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label className="text-lg">Original Price (in ₹)</Label>
                <Input
                  type="number"
                  value={input.originalPrice}
                  onChange={changeInputHandler}
                  name="originalPrice"
                  placeholder="Ex. 2999"
                />
              </div>
              <div>
                <Label className="text-lg">Selling Price (in ₹)</Label>
                <Input
                  type="number"
                  value={input.sellingPrice}
                  onChange={changeInputHandler}
                  name="sellingPrice"
                  placeholder="Ex. 999"
                />
              </div>
              <div>
                <Label className="text-lg">Course Thumbnail</Label>
                <Input
                  onChange={changeThumbnailHandler}
                  type="file"
                  accept="image/*"
                  name="courseThumbnail"
                />
                {previewThumbnail && (
                  <img
                    src={previewThumbnail}
                    className="max-w-sm max-h-60 mt-1"
                    alt=""
                  />
                )}
              </div>
              <div className="flex gap-2 mt-2">
                <Button
                  onClick={() => navigate("/admin/courses")}
                  variant="outline"
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <PulseLoader size="12px" color="white" />
                      <h5>Please wait</h5>
                    </div>
                  ) : (
                    "Save changes"
                  )}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CourseTab;

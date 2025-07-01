import PurchaseCourseBtn from "@/components/PurchaseCourseBtn";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  useCreateCheckoutSessionMutation,
  useGetCourseDetailWithStatusQuery,
} from "@/features/api/purchaseApi";
import { Info, Lock, PlayCircle } from "lucide-react";
import React from "react";
import ReactPlayer from "react-player";
import { useNavigate, useParams } from "react-router-dom";

const CourseDetails = () => {
  const courselock = true;
  const purchaseCourse = false;
  const params = useParams();
  const courseId = params.id;

  const { data, isLoading, error, isSuccess } =
    useGetCourseDetailWithStatusQuery(courseId);

  const course = data?.course;
  const purchased = data?.purchased;
  console.log(course);
  const navigate = useNavigate();

  const handleContinueCourse = () => {
    if (purchased) {
      navigate(`/course-progress/${courseId}`);
    }
  };

  return (
    <div>
      <div>
        <div className="flex flex-col gap-3 bg-linear-to-r from-purple-500 via-zinc-700 to-pink-500 text-white px-4 py-8">
          <div>
            <h2 className="text-2xl font-medium">{data?.course?.title}</h2>
            <h2 className="text-md font-medium">{data?.course?.subTitle}</h2>
          </div>
          <div>
            <h3>By {data?.course?.creator?.name}</h3>
          </div>
          <div className="flex items-center gap-1">
            <Info size="16px" />
            <h5>
              {" "}
              Last updated{" "}
              {new Date(data?.course?.updatedAt).toLocaleDateString("en-GB")}
            </h5>
          </div>
          <div>
            <h5>Students enrolled: {data?.course?.enrolledStudents?.length}</h5>
          </div>
        </div>
        <div className="flex flex-col gap-2 my-4 px-4">
          <h2 className="text-2xl font-medium">Description</h2>
          <p>{data?.course?.description}</p>
        </div>
        <div className="flex flex-col gap-4 md:flex-row px-4">
          <div className="w-full md:w-1/2">
            <Card>
              <CardHeader>
                <h2 className="text-xl font-medium">Course Contents</h2>
                <CardDescription>
                  <h5 className="text-zinc-500">
                    {course?.lectures?.length} Lectures
                  </h5>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  {course?.lectures?.map((lecture, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span>
                        {courselock ? <PlayCircle size="18px" /> : <Lock />}
                      </span>
                      <p className="text-lg">{lecture?.title}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="w-full md:w-1/2">
            <Card>
              <CardContent>
                <div>
                  <div className="aspect-video">
                    <ReactPlayer
                      width="100%"
                      height="100%"
                      url={course?.lectures[0].videoUrl}
                      controls={true}
                    />
                  </div>
                  <Separator className="my-2" />
                  <div className="text-lg font-medium">Video Title</div>
                  <div className="font-medium">₹ {course?.sellingPrice}</div>
                </div>
              </CardContent>
              <CardFooter>
                {purchased ? (
                  <Button onClick={handleContinueCourse} variant="custom">
                    Continue course
                  </Button>
                ) : (
                  <PurchaseCourseBtn courseId={courseId} />
                )}
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;

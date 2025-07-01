import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  useCompleteCourseMutation,
  useGetCourseProgressQuery,
  useIncompleteCourseMutation,
  useUpdateLectureProgressMutation,
} from "@/features/api/courseProgressApi";
import { CheckCircle2, CirclePlay, CloudLightning } from "lucide-react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

const CourseProgress = () => {
  const params = useParams();
  const courseId = params.id;
  const { data, isLoading, error, isSuccess, refetch } =
    useGetCourseProgressQuery(courseId);

  const [
    updateLectureProgress,
    { data: updateLectureData, isLoading: updateLectureLoading },
  ] = useUpdateLectureProgressMutation();

  const [completeCourse, {data:completeData, isSuccess: completeSuccess}] = useCompleteCourseMutation()
  const [incompleteCourse, {data:incompleteData, isSuccess: incompleteSuccess}] = useIncompleteCourseMutation()

  const courseDetails = data?.data?.courseDetails;
  const progress = data?.data.progress;
  const completed = data?.data.completed

  const [currentLecture, setCurrentLecture] = useState(null);

  useEffect(() => {
    if (isSuccess && courseDetails?.lectures?.length > 0 && !currentLecture) {
      setCurrentLecture(courseDetails.lectures[0]);
    }
  }, [isSuccess, courseDetails, currentLecture]);

  const isLectureCompleted = (lectureId) => {
    return progress?.some(
      (prog) => prog.lectureId === lectureId && prog.viewed
    );
  };

  const handleSelectedLecture = (lecture) => {
    setCurrentLecture(lecture);
  };

  const handleLectureProgress = async (lectureId) => {
    await updateLectureProgress({ courseId, lectureId });
    refetch();
  };

  const handleCompleteCourse = async () => {
    console.log(completeData);
    await completeCourse(courseId)
    refetch()
  }

  const handleIncompleteCourse =  async() => {
    console.log(incompleteData);
    await incompleteCourse(courseId)
    refetch()
  }

useEffect(() => {
  if (completeSuccess) {
    toast.success("Course marked as complete!");
  }
}, [completeSuccess]);

useEffect(() => {
  if (incompleteSuccess) {
    toast.success("Course marked as incomplete!");
  }
}, [incompleteSuccess]);


  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h2 className="text-3xl font-semibold">{courseDetails?.title}</h2>
<Button
  onClick={completed ? handleIncompleteCourse : handleCompleteCourse}
  variant="custom"
>
  Mark as {completed ? "Incomplete" : "Completed"}
</Button>

      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 md:w-3/5 h-fit rounded-lg shadow-lg p-4">
          <video
            src={currentLecture?.videoUrl}
            controls
            onEnded={() => handleLectureProgress(currentLecture?._id || initialLecture?._id)}
            className="w-full h-auto md:rounded-lg"
          />
          <div className="mt-2">
            <h3 className="font-medium text-lg">
              {`Lecture ${
                courseDetails?.lectures.findIndex(
                  (lec) => lec._id === currentLecture?._id
                ) + 1
              } : ${currentLecture?.title}`}
            </h3>
          </div>
        </div>

        <div className="flex flex-col w-full md:w-2/5 border-t md:border-t-0 md:border-l border-gray-200 md:pl-4 pt-4 md:pt-0">
          <h2 className="font-semibold text-xl mb-4">Course Lectures</h2>
          <div className="flex-1 overflow-y-auto">
            {courseDetails?.lectures?.map((lecture) => (
              <Card
                onClick={() => handleSelectedLecture(lecture)}
                key={lecture._id}
                className={`mb-3 py-1 cursor-pointer ${
                  currentLecture?._id === lecture?._id ? "bg-zinc-200 dark:bg-zinc-600" : ""
                }`}
              >
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center">
                    {isLectureCompleted(lecture._id) ? (
                      <CheckCircle2 size={24} className="text-green-500 mr-2" />
                    ) : (
                      <CirclePlay size={24} className="text-gray-500 dark:text-white mr-2" />
                    )}
                    <CardTitle className="text-lg font-medium">
                      {lecture.title}
                    </CardTitle>
                  </div>
                  {isLectureCompleted(lecture._id) && (
                    <Badge
                      variant={"outline"}
                      className="bg-green-200 text-green-600"
                    >
                      Completed
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseProgress;


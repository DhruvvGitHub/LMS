import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { CheckCircle2, CirclePlay } from "lucide-react";

const CourseProgress = () => {
  // Dummy static data
  const courseTitle = "React for Beginners";
  const lectures = [
    { _id: "1", lectureTitle: "Introduction to React", completed: true },
    { _id: "2", lectureTitle: "JSX & Components", completed: true },
    { _id: "3", lectureTitle: "State and Props", completed: false },
    { _id: "4", lectureTitle: "Hooks Overview", completed: false },
  ];

  const currentLecture = lectures[0];

  return (
    <div className="p-4">
      {/* Course Title & Button */}
      <div className="flex justify-between mb-4">
        <h2 className="text-3xl font-semibold">{courseTitle}</h2>
        <Button variant="default">Mark as completed</Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Video Player */}
        <div className="flex-1 md:w-3/5 h-fit rounded-lg shadow-lg p-4">
          <video
            src="/sample-video.mp4"
            controls
            className="w-full h-auto md:rounded-lg"
          />
          <div className="mt-2">
            <h3 className="font-medium text-lg">
              Lecture 1: {currentLecture.lectureTitle}
            </h3>
          </div>
        </div>

        {/* Sidebar Lecture List */}
        <div className="flex flex-col w-full md:w-2/5 border-t md:border-t-0 md:border-l border-gray-200 md:pl-4 pt-4 md:pt-0">
          <h2 className="font-semibold text-xl mb-4">Course Lectures</h2>
          <div className="flex-1 overflow-y-auto">
            {lectures.map((lecture, index) => (
              <Card key={lecture._id} className="mb-3">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center">
                    {lecture.completed ? (
                      <CheckCircle2 size={24} className="text-green-500 mr-2" />
                    ) : (
                      <CirclePlay size={24} className="text-gray-500 mr-2" />
                    )}
                    <CardTitle className="text-lg font-medium">
                      {lecture.lectureTitle}
                    </CardTitle>
                  </div>
                  {lecture.completed && (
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

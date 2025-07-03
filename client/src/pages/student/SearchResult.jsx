import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLoadUserQuery } from "@/features/api/authApi";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SearchResult = ({ courseId, buttonText, course }) => {
  const [isEnrolled, setIsEnrolled] = useState(false);

  const { data, isLoading } = useLoadUserQuery();

  useEffect(() => {
    course.enrolledStudents.forEach((userId) => {
      if (userId === data.user._id) setIsEnrolled(true);
    });
  });
  return (
    <div>
      <div>
        <Link to={`/course-detail/${course._id}`}>
          <Card className="p-0 pb-6 overflow-hidden">
            <img
              src={course?.courseThumbnail}
              className="w-full h-48 object-cover"
              alt="course thumbnail"
              onError={(e) => {
                e.currentTarget.src = "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png";
              }}
            />
            <CardContent >
              <div className="flex flex-col gap-4">
                <div>
                  <h2 className="text-lg font-semibold truncate">
                    {course?.title}
                  </h2>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <img
                        src={
                          course?.creator?.photoUrl ||
                          "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                        }
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png";
                        }}
                        alt="C"
                        className="w-8 h-8 rounded-full"
                      />
                      <h5 className="text-md text-zinc-500">
                       By {course?.creator.name}
                      </h5>
                    </div>
                    <Badge className="px-2 text-xs">
                      <p>
                      {course?.difficultyLevel.toUpperCase()}
                      </p>
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <p className="text-lg font-medium text-zinc-500 line-through">
                      ₹{course?.originalPrice}
                    </p>
                    <p className="text-lg font-medium">
                      ₹{course?.sellingPrice}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-fit bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 text-white hover:text-white"
                >
                  {isEnrolled ? "Continue" : "Purchase"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
};

export default SearchResult;

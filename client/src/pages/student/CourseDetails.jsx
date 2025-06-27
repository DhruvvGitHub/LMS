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
import { useCreateCheckoutSessionMutation } from "@/features/api/purchaseApi";
import { Info, Lock, PlayCircle } from "lucide-react";
import React from "react";
import { useParams } from "react-router-dom";

const CourseDetails = () => {
  const courselock = true;
  const purchaseCourse = false;
  const params= useParams()
  const courseId = params.id

  return (
    <div>
      <div>
        <div className="flex flex-col gap-3 bg-linear-to-r from-purple-500 via-zinc-700 to-pink-500 text-white px-4 py-8">
          <div>
            <h2 className="text-2xl font-medium">Course Title</h2>
            <h2 className="text-md font-medium">Course Sub Title</h2>
          </div>
          <div>
            <h3>By Creator name</h3>
          </div>
          <div className="flex items-center gap-1">
            <Info size="16px" />
            <h5> Last updated 3/09/3221</h5>
          </div>
          <div>
            <h5>Students enrolled: 20</h5>
          </div>
        </div>
        <div className="flex flex-col gap-2 my-4">
          <h2 className="text-2xl font-medium">Description</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
            impedit provident, tenetur enim veniam voluptas harum. Consequatur
            sint voluptate mollitia?
          </p>
        </div>
        <div className="flex flex-col gap-4 md:flex-col">
          <div>
            <Card>
              <CardHeader>
                <h2 className="text-xl font-medium">Card Header</h2>
                <CardDescription>
                  <h5 className="text-zinc-500">4 Lectures</h5>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  {[1, 2, 3].map((lecture, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span>
                        {courselock ? <PlayCircle size="18px" /> : <Lock />}
                      </span>
                      <p className="text-lg">Lecture title</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardContent>
                <div>
                  <div className="aspect-video">Video Idhr aayega</div>
                  <Separator className="my-2" />
                  <div className="text-lg font-medium">Video Title</div>
                  <div className="font-medium">₹ Course Price</div>
                </div>
              </CardContent>
              <CardFooter>
                {purchaseCourse ? (
                  <Button variant="custom">Continue course</Button>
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

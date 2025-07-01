import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  useEditLectureMutation,
  useGetLectureByIdQuery,
  useRemoveLectureMutation,
} from "@/features/api/courseApi";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PulseLoader } from "react-spinners";
import { toast } from "sonner";

const MEDIA_API = "http://localhost:3000/media";

const LectureTab = () => {
  const [title, setTitle] = useState("");
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [isFree, setisFree] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [btndisable, setBtndisable] = useState(true);

  const params = useParams();
  const courseId = params.id;
  const { lectureId } = params;

  const [editLecture, { data, isLoading: updateLoading, error }] =
    useEditLectureMutation();

  const [
    removeLecture,
    { data: removeLectureData, isLoading: removeLectureLoading },
  ] = useRemoveLectureMutation();

  const { data: lectureData } = useGetLectureByIdQuery(lectureId);
  console.log(lectureData);
  const lecture = lectureData?.lecture;

  useEffect(() => {
    if (lecture) {
      setTitle(lecture.title);
      setisFree(lecture.isFreeForPreview);
      setUploadVideoInfo(lecture.videoInfo);
    }
  }, [lecture]);

  const fileChangeHandler = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      setMediaProgress(true);
      try {
        const res = await axios.post(`${MEDIA_API}/upload-video`, formData, {
          onUploadProgress: ({ loaded, total }) => {
            setUploadProgress(Math.round(loaded * 100) / total);
          },
        });

        if (res.data.success) {
          setUploadVideoInfo({
            videoUrl: res.data.data.url,
            publicId: res.data.data.public_id,
          });
          setBtndisable(false);
          toast.success(res.data.message);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setMediaProgress(false);
      }
    }
  };

  const editLectureHandler = async () => {
    const res = await editLecture({
      title,
      videoInfo: uploadVideoInfo,
      courseId,
      lectureId,
      isFreeForPreview: isFree,
    });

    console.log(res, data);
    if (res.data.success) {
      toast.success(res.data.message);
    }
    if (!res.data.success) {
      toast.success(res.data.error.message);
    }
  };

  const removeLectureHandler = async () => {
    try {
      const res = await removeLecture(lectureId);
      console.log(res);
      if (res.data.success) {
        toast.success(res.data.message);
      }
      if (!res.data.success) {
        toast.success(res.error.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
              <h2 className="text-xl">Edit lecture</h2>
              <CardDescription>
                <p>Make changes to your lecture, and click save when done</p>
              </CardDescription>
            </div>
            <div>
              <Button onClick={removeLectureHandler} variant="destructive">
                {removeLectureLoading ? (
                  <div className="flex items-center gap-2">
                    <PulseLoader size="12px" color="white" />
                    <h5>Please wait</h5>
                  </div>
                ) : (
                  "Remove Lecture"
                )}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1">
            <Label className="text-lg">Title</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Introducrtion to Javascript"
            />
          </div>
          <div className="my-5">
            <Label className="text-lg">
              Video <span className="text-red-500">*</span>
            </Label>
            <Input
              onChange={fileChangeHandler}
              type="file"
              accept="video/*"
              placeholder="Ex. Introduction to Javascript"
            />
            {mediaProgress && (
              <div>
                <Progress value={uploadProgress} />
                <p>{uploadProgress}% uploaded</p>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={isFree}
              onCheckedChange={(val) => setisFree(val)}
              id="isVideoFree"
            />

            <Label className="text-lg" htmlFor="isVideoFree">
              Is this video FREE
            </Label>
          </div>
          <Button
            onClick={editLectureHandler}
            variant="custom"
            className="mt-4"
          >
            {updateLoading ? (
              <div className="flex items-center gap-2">
                <PulseLoader size="12px" color="white" />
                <h5>Please wait</h5>
              </div>
            ) : (
              "Update"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default LectureTab;

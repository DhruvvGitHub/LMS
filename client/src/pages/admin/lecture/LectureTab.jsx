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
import { useEditLectureMutation } from "@/features/api/courseApi";
import axios from "axios";
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

const MEDIA_API = "http://localhost:3000/media";

const LectureTab = () => {
  const [title, setTitle] = useState("");
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [isFree, setisFree] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [btndisable, setBtndisable] = useState(true);

  const [editLecture, { data, isLoading, error }] = useEditLectureMutation();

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

  const params = useParams();
  const courseId = params.id;
  const { lectureId } = params;

  const editLectureHandler = async () => {
    const res = await editLecture({
      title,
      videoInfo: uploadVideoInfo,
      courseId,
      lectureId,
      isFreeForPreview: isFree,
    });

    console.log(res, data);
    if(res.data.success) {
        toast.success(res.data.message)
    }
  };

  return (
    <div>
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div>
            <h2 className="text-xl">Edit lecture</h2>
            <CardDescription>
              <p>Make changes to your lecture, and click save when done</p>
            </CardDescription>
          </div>
          <div>
            <Button variant="destructive">Remove lecture</Button>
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
              className="w-fit mb-2"
            />
            {mediaProgress && (
              <div>
                <Progress value={uploadProgress} />
                <p>{uploadProgress}% uploaded</p>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="isVideoFree" />
            <Label className="text-lg" htmlFor="isVideoFree">
              Is this video FREE
            </Label>
          </div>
          <Button
            onClick={editLectureHandler}
            variant="custom"
            className="mt-4"
          >
            Update
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default LectureTab;

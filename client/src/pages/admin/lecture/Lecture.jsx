import { SquarePen } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Lecture = ({ lecture, courseId, index }) => {
    
    const navigate = useNavigate()
    const goToUpdateLecture = () => {
        navigate(`/admin/courses/${courseId}/lectures/${lecture._id}`)
    }

  return (
    <div className="flex items-center justify-between px-2 py-2 rounded-sm bg-zinc-100 dark:bg-zinc-700">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-medium">Lecture {index+1} - {lecture.title}</h3>
      </div>
      <div>
        <SquarePen onClick={goToUpdateLecture} />
      </div>
    </div>
  );
};

export default Lecture;

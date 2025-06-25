import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetCreatorCourseQuery } from "@/features/api/courseApi";
import { useNavigate } from "react-router-dom";

const CourseTable = () => {
  const { data, isLoading } = useGetCreatorCourseQuery();
  const navigate = useNavigate();

  if (isLoading) {
    console.log("loading");
  }
  if (data) {
    console.log(data);
  } else {
    console.log("no");
  }

  return (
    <div>
      <Button onClick={() => navigate("create")} variant="custom">
        Create new course
      </Button>
      <div className="w-full mt-4">
        <Table>
          <TableCaption>A list of your created courses.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableCell className="font-medium">Title</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Status</TableCell>
              <TableCell className="text-right">Actions</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.courses?.map((course, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{course?.title}</TableCell>
                <TableCell>Paid</TableCell>
                <TableCell>
                  {course?.isPublished ? "Published" : "Draft"}
                </TableCell>
                <TableCell className="text-right">
                  <Button onClick={() => navigate(`${course._id}`)} variant="outline">Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CourseTable;

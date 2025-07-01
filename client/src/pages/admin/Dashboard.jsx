import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetPurchasedCoursesQuery } from "@/features/api/purchaseApi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const { data, isSuccess, isError, isLoading } = useGetPurchasedCoursesQuery();
  const purchasedCourses = data?.purchasedCourses;

  const courseData = purchasedCourses?.map((course) => ({
    name: course?.courseId?.title,
    price: course?.courseId?.sellingP,
  }));

  const totalRevenue = purchasedCourses?.reduce(
    (acc, element) => acc + (element.amount || 0),
    0
  );

  const totalSales = purchasedCourses?.length;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-4xl bg-gradient-to-r from-purple-500 via-zinc-600 dark:via-zinc-400 to-pink-600 bg-clip-text text-transparent ">
                Total Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <h5 className="text-4xl bg-gradient-to-r from-purple-500 via-zinc-600 dark:via-zinc-400 to-pink-600 bg-clip-text text-transparent">
                {totalRevenue}
              </h5>
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-4xl bg-gradient-to-r from-purple-500 via-zinc-600 dark:via-zinc-400 to-pink-600 bg-clip-text text-transparent ">
                Total Sales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <h5 className="text-4xl bg-gradient-to-r from-purple-500 via-zinc-600 to-pink-600 bg-clip-text text-transparent">
                {totalSales}
              </h5>
            </CardContent>
          </Card>
        </div>
      </div>
      <div>
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-700">
              Course Sale Graph
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={courseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis
                  dataKey="name"
                  stroke="#6b7280"
                  angle={-30} // Rotated labels for better visibility
                  textAnchor="end"
                  interval={0} // Display all labels
                />
                <YAxis stroke="#6b7280" />
                <Tooltip formatter={(value, name) => [`₹${value}`, name]} />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#4a90e2" // Changed color to a different shade of blue
                  strokeWidth={3}
                  dot={{ stroke: "#4a90e2", strokeWidth: 2 }} // Same color for the dot
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

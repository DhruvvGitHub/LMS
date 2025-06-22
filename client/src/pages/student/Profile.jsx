import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Course from "./Course";
import { Skeleton } from "@/components/ui/skeleton";
import { useLoadUserQuery } from "@/features/api/authApi";

const Profile = () => {

    const {data, isLoading, isFetching} = useLoadUserQuery()
    console.log(data);
    
    if (isLoading || isFetching || !data) {
       return (
        Array.from({ length: 8 }).map((_, index) => (
            <ProfileSkeleton key={index} />
          ))
       )
    }
    //   const enrolledCourses = [1, 2, 3, 45];
    
    const {user} = data
    return (
    <div>
      <h2 className="text-xl md:text-2xl font-medium mb-4">Profile Details</h2>
      <Card className="px-4">
        <div className="flex flex-col gap-4">
          <div>
            <Avatar className="w-20 h-20">
              <AvatarImage src={user.photoUrl} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-medium">
              Name: <span className="text-zinc-500">{user.name}</span>{" "}
            </h2>
            <h2 className="font-medium">
              Email: <span className="text-zinc-500">{user.email}</span>{" "}
            </h2>
            <h2 className="font-medium">
              Role: <span className="text-zinc-500">{user.role.charAt(0).toUpperCase() + user.role.slice(1)}
</span>{" "}
            </h2>
          </div>
        </div>
        <div>
          <Dialog>
            <form>
              <DialogTrigger asChild>
                <Button variant="outline">Edit Profile</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Edit profile</DialogTitle>
                  <DialogDescription>
                    Make changes to your profile here. Click save when
                    you&apos;re done.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4">
                  <div className="grid gap-3">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="profile-photo">Proifle Photo</Label>
                    <Input type="file" accept="image/*" name="profile-photo" />
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Save changes</Button>
                </DialogFooter>
              </DialogContent>
            </form>
          </Dialog>
        </div>
      </Card>
      <h2 className="my-4 text-xl md:text-2xl font-medium">Enrolled Courses</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {user.enrolledCourses.length === 0 ? (
          <div className="w-full col-span-full mt-8 flex flex-col items-center">
            <p className="text-center text-lg md:text-xl lg:text-2xl text-zinc-500">
              You are not enrolled in any course
            </p>
            <Button
              variant="outline"
              className="w-fit mt-4 bg-gradient-to-r from-purple-500 via-zinc-800 to-pink-600 text-white hover:text-white"
            >
              Explore All Courses
            </Button>
          </div>
        ) : (
          user.enrolledCourses.map((course, index) => (
            <Course key={index} course={course} buttonText="Learn now" />
          ))
        )}
      </div>
    </div>
  );
};

export default Profile;

const ProfileSkeleton = () => {
  return (
    <div className="bg-white shadow-md hover:shadow-lg transition-shadow rounded-lg overflow-hidden">
      <Skeleton className="w-full h-36" />
      <div className="px-5 py-4 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-4 w-20" />
          </div>
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="h-4 w-1/4" />
      </div>
    </div>
  );
};

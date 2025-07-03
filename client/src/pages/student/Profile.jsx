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
import {
  useLoadUserQuery,
  useUpdateUserMutation,
} from "@/features/api/authApi";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { MoonLoader } from "react-spinners";

const Profile = () => {
  const { data, isLoading, isFetching, refetch } = useLoadUserQuery();
  const [
    updateUser,
    { data: updateUserData, isLoading: updateLoading, error },
  ] = useUpdateUserMutation();

  const [input, setInput] = useState({
    name: "",
    profilePhoto: "",
  });

  const [open, setOpen] = useState(false);

  const changeInputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput({ ...input, profilePhoto: file });
    }
  };

  const updateUserHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", input.name);
      formData.append("profilePhoto", input.profilePhoto);

      const res = await updateUser(formData).unwrap(); // get the actual response

      if (res.success) {
        toast.success("Profile updated successfully");
        setOpen(false);
        refetch();
      } else {
        toast.error(res.message || "Could not update profile");
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };

  const userr = data?.user;
  useEffect(() => {
    if (userr) {
      setInput({
        name: userr.name,
      });
    }
  }, [userr]);

  if (isLoading || isFetching || !data) {
    return Array.from({ length: 8 }).map((_, index) => (
      <ProfileSkeleton key={index} />
    ));
  }

  const user = data && data.user;
  return (
    <div className="mb-4">
      <h2 className="text-xl md:text-2xl font-medium mt-2 mb-4">
        Profile Details
      </h2>
      <Card className="px-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center">
            <Avatar className="w-20 h-20">
              <AvatarImage src={user?.photoUrl} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-medium">
              Name: <span className="text-zinc-500">{user?.name}</span>{" "}
            </h2>
            <h2 className="font-medium">
              Email: <span className="text-zinc-500">{user?.email}</span>{" "}
            </h2>
            <h2 className="font-medium">
              Role:{" "}
              <span className="text-zinc-500">
                {user?.role.charAt(0).toUpperCase() + user?.role.slice(1)}
              </span>{" "}
            </h2>
          </div>
        </div>
        <div>
          <Dialog open={open} onOpenChange={setOpen}>
            <form>
              <DialogTrigger asChild>
                <Button variant="outline" onClick={() => setOpen(true)}>
                  Edit Profile
                </Button>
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
                    <Input
                      onChange={changeInputHandler}
                      value={input.name}
                      id="name"
                      name="name"
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="profile-photo">Proifle Photo</Label>
                    <Input
                      onChange={changeFileHandler}
                      type="file"
                      accept="image/*"
                      name="profile-photo"
                    />
                    {userr.photoUrl ? (
                      <p className="text-xs text-zinc-500">
                        Choose a new profile photo if you want to update it
                      </p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" onClick={updateUserHandler}>
                    {updateLoading ? (
                      <div className="flex items-center gap-2">
                        <MoonLoader size={16} color={window.matchMedia('(prefers-color-scheme: dark)').matches ? 'black' : 'white'} />
                        <span className={window.matchMedia('(prefers-color-scheme: dark)').matches ? 'text-black' : 'text-white'}>Please wait</span>
                      </div>
                    ) : (
                      "Save Changes"
                    )}
                  </Button>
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

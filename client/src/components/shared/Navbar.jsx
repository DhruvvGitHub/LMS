import { LogOut, Menu, School } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DarkMode from "@/DarkMode";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "@/features/api/authApi";
import { toast } from "sonner";
import { useSelector, useDispatch } from "react-redux";
import { authApi } from "@/features/api/authApi";
import { userLoggedOut } from "@/features/authSlice";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();

  const logoutHandler = async () => {
    const res = await logoutUser().unwrap();
    if (res.success) {
      dispatch(userLoggedOut());
      dispatch(authApi.util.resetApiState());
      toast.success(res.message);
      navigate("/login");
    }
  };

  return (
    <div className="w-full flex items-center justify-between px-4 py-6 dark:bg-[#0A0A0A] bg-white border-b dark:border-b-gray-600 border-b-gray-200 z-10">
      <div className="flex items-center gap-2">
        <Link to="/"><h2 className="font-semibold text-2xl md:text-3xl bg-gradient-to-r from-purple-600 via-zinc-800 dark:via-zinc-300 to-pink-600 bg-clip-text text-transparent">LearnStack</h2></Link>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Avatar>
                  <AvatarImage src={user?.photoUrl} />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  {" "}
                  <Link to="/my-learnings" className="text-zinc-900 dark:text-white">
                    My Learnings
                  </Link>{" "}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link to="/profile" className="text-zinc-900 dark:text-white">
                    My Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logoutHandler}>
                  <Link className="flex  items-center gap-1 text-zinc-900 dark:text-white">
                  <LogOut color="red"/>
                  Logout
                  </Link>
                </DropdownMenuItem>
                {user.role === "instructor" && (
                  <DropdownMenuItem>
                    <Link to="/admin/courses">Dashboard</Link>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                onClick={() => navigate("/login")}
                variant="outline"
                className="bg-transparent"
              >
                Login
              </Button>
              <Button onClick={() => navigate("/login")}>Sign Up</Button>
            </div>
          )}
        </div>
        <div>
          <DarkMode />
        </div>
        <div className="flex md:hidden">
          <MobileNavbar user={user} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

const MobileNavbar = ({user}) => {
  const navigate = useNavigate();

  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();

    const logoutHandler = async () => {
    const res = await logoutUser().unwrap();
    if (res.success) {
      toast.success(res.message);
      navigate("/login");
    }
  };

  return (
    <Sheet>
      <SheetTrigger>
        <Menu />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <div className="flex items-end justify-between">
            <SheetTitle className="mt-16 text-xl">LearnStack</SheetTitle>
            <Avatar>
              <AvatarImage src={user?.photoUrl} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
          <SheetDescription></SheetDescription>
          <nav className="flex flex-col gap-4">
            <Link to="/my-learnings">
              <span>My Learnings</span>
            </Link>
            <Link to="/profile">
              <span>Edit Profile</span>
            </Link>
            <Link onClick={logoutHandler} className="flex">
              <LogOut color="red" />
              <p>Logout</p>
            </Link>
          </nav>
          {user?.role === "instructor" && (
            <SheetFooter>
              <Button>
                <Link to="/admin/courses">Dashboard</Link>
              </Button>
            </SheetFooter>
          )}
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

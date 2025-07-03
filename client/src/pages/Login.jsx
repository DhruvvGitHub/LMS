import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import {
  useLoginUserMutation,
  useRegisterUserMutation,
} from "@/features/api/authApi";
import { PulseLoader } from "react-spinners";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";

export function Login() {
  const navigate = useNavigate();

  const [loginInput, setLoginInput] = useState({
    email: "",
    password: "",
  });

  const [signUpInput, setSignUpInput] = useState({
    name: "",
    email: "",
    password: "",
    role: false,
  });

  const [
    registerUser,
    {
      data: registerData,
      error: registerError,
      isLoading: registerLoading,
      isSuccess: registerSuccess,
    },
  ] = useRegisterUserMutation();

  const [
    loginUser,
    {
      data: loginrData,
      error: loginError,
      isLoading: loginLoading,
      isSuccess: loginSuccess,
    },
  ] = useLoginUserMutation();

  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignUpInput({ ...signUpInput, [name]: value });
    } else {
      setLoginInput({ ...loginInput, [name]: value });
    }
  };

  const handleCheckboxChange = (e) => {
    setSignUpInput((prev) => ({
      ...prev,
      role: e.target.checked,
    }));
  };

  const handleRegistration = async (type) => {
    const inputData = type === "signup" ? signUpInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser;

    try {
      const response = await action(inputData).unwrap();
      if (response.success) {
        navigate("/");
      }

      toast.success(
        type === "signup"
          ? "Account created successfully!"
          : `Welcome back, ${response?.user?.name || "User"}!`
      );
    } catch (error) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="w-full h-full">
      <div className="w-full h-full flex items-center justify-center">
        <Tabs defaultValue="login" className="w-sm lg:w-md">
          <TabsList className="w-full">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Signup</TabsTrigger>
          </TabsList>

          {/* Login Tab */}
          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                  to your existing account if you have one
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    name="email"
                    value={loginInput.email}
                    onChange={(e) => changeInputHandler(e, "login")}
                    type="text"
                    placeholder="pedro@gmail.com"
                    required
                    autoComplete="off"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    name="password"
                    value={loginInput.password}
                    onChange={(e) => changeInputHandler(e, "login")}
                    type="password"
                    required
                    autoComplete="off"
                  />
                  <Link to="/forgot-password" className="text-blue-500">
                    Forgot password?
                  </Link>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={() => handleRegistration("login")}>
                  {loginLoading ? (
                    <div className="flex items-center gap-2">
                      <PulseLoader size="12px" color={window.matchMedia('(prefers-color-scheme: dark)').matches ? 'black' : 'white'} />
                      <h5 className={window.matchMedia('(prefers-color-scheme: dark)').matches ? 'text-black' : 'text-white'}>Please wait</h5>
                    </div>
                  ) : (
                    "Login"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Signup Tab */}
          <TabsContent value="signup">
            <Card>
              <CardHeader>
                <CardTitle>Signup</CardTitle>
                <CardDescription>and create a new account</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="signup-name">Name</Label>
                  <Input
                    id="signup-name"
                    name="name"
                    value={signUpInput.name}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    type="text"
                    placeholder="Pedro Duarte"
                    required
                    autoComplete="off"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    name="email"
                    value={signUpInput.email}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    type="text"
                    placeholder="pedro@gmail.com"
                    required
                    autoComplete="off"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    name="password"
                    value={signUpInput.password}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    type="password"
                    required
                    autoComplete="off"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    name="role"
                    value={signUpInput.role}
                    onChange={handleCheckboxChange}
                    type="checkbox"
                    id="instructor"
                    className="w-4 h-4"
                  />
                  <Label htmlFor="instructor" className="text-md">
                    Are you an instructor ?
                  </Label>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={() => handleRegistration("signup")}>
                  {registerLoading ? (
                    <div className="flex items-center gap-2">
                      <PulseLoader size="12px" color={window.matchMedia('(prefers-color-scheme: dark)').matches ? 'black' : 'white'} />
                      <h5 className={window.matchMedia('(prefers-color-scheme: dark)').matches ? 'text-black' : 'text-white'}>Please wait</h5>
                    </div>
                  ) : (
                    "Create an account"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default Login;

import { AppWindowIcon, CodeIcon } from "lucide-react";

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

export function Login() {
  const [loginInput, setLoginInput] = useState({
    email: "",
    password: "",
  });

  const [signUpInput, setSignUpInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignUpInput({ ...signUpInput, [name]: value });
    } else {
      setLoginInput({ ...loginInput, [name]: value });
    }
  };

  const handleRegistration = (type) => {
    if(type === "signup") {
        console.log(signUpInput)
    } else {
        console.log(loginInput);
    }
  }

  return (
    <div className="w-full h-screen flex items-center justify-center bg-red-500">
      <div className="flex w-full max-w-sm flex-col gap-6 bg-red-100">
        <Tabs defaultValue="login">
          <TabsList className="bg-red-400">
            <TabsTrigger value="login" className="text-white">
              Login
            </TabsTrigger>
            <TabsTrigger value="signup" className="bg-red-400 text-white">
              Signup
            </TabsTrigger>
          </TabsList>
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
                  <Label htmlFor="email">Email</Label>
                  <Input
                    onChange={(e) => changeInputHandler(e, "login")}
                    name="email"
                    value={loginInput.email}
                    type="text"
                    placeholder="pedro@gmail.com"
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    onChange={(e) => changeInputHandler(e, "login")}
                    name="password"
                    value={loginInput.password}
                    type="password"
                    required
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={()=> handleRegistration("login")}>Login</Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="signup">
            <Card>
              <CardHeader>
                <CardTitle>Signup</CardTitle>
                <CardDescription>and create a new account</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    onChange={(e) => changeInputHandler(e, "signup")}
                    name="name"
                    value={signUpInput.name}
                    type="text"
                    placeholder="Pedro Duarte"
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    onChange={(e) => changeInputHandler(e, "signup")}
                    name="email"
                    value={signUpInput.email}
                    type="text"
                    placeholder="pedro@gmail.com"
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    onChange={(e) => changeInputHandler(e, "signup")}
                    name="password"
                    value={signUpInput.password}
                    type="password"
                    required
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={()=> handleRegistration("signup")}>Create Account</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default Login;

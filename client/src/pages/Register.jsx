import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";

const Register = ({onLogin}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handelSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await api.post("/api/auth/signup", {
        name,
        email,
        password,
      });

      onLogin(result.data.user);
      setLoading(false);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.log(error);
      setError(
        error.response?.data?.message || "Login failed. Please try again",
      );
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-200 p-4 text-white sm:p-6">
      <Card className="w-full max-w-lg gap-0 overflow-hidden rounded-2xl border-[#292929] bg-[#171717] py-0 sm:rounded-3xl">
        <CardHeader className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-8">
              <CardTitle className="text-xl text-white font-medium sm:text-2xl">
                Create New Account
              </CardTitle>
              <CardDescription className="mt-2 text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
                Enter your name , email and password below to create new account
              </CardDescription>
            </div>
            <Link
              to="/login"
              className="shrink-0 text-sm font-medium text-white hover:underline sm:text-base">
              Sign In
            </Link>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5 sm:px-8 sm:pb-8">
          <form onSubmit={handelSubmit} className="space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm text-white sm:text-base">
                Name
              </Label>
              <Input
                onChange={(e) => setName(e.target.value)}
                value={name}
                id="name"
                placeholder="Your Name"
                required
                className="h-12 rounded-xl border-2 border-[#404040] bg-[#202020] px-4 text-sm text-white sm:h-14 sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm text-white sm:text-base">
                Email
              </Label>
              <Input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                id="email"
                placeholder="abc@example.com"
                required
                className="h-12 rounded-xl border-2 border-[#404040] bg-[#202020] px-4 text-sm text-white sm:h-14 sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm text-white sm:text-base">
                Password
              </Label>
              <Input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                id="password"
                placeholder="******"
                required
                type="password"
                className="h-12 rounded-xl border-2 border-[#404040] bg-[#202020] px-4 text-sm text-white sm:h-14 sm:text-base"
              />
            </div>

            <div className="-mx-5 border-[#353535] px-5 sm:-mx-8 sm:px-8 sm:pt-8">
              {error && (
                <p className="text-sm text-red-400" role="alert">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                className="h-12 w-full rounded-xl bg-white text-sm text-black hover:bg-gray-200 sm:h-14 sm:text-base">
                {loading ? " Creating..." : "Register Now"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;

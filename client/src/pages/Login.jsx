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

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await api.post("/api/auth/login", {
        email,
        password,
      });
      onLogin(result.data.user);
      setLoading(false);

      // Navigate after successful login
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.log(error);

      setError(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-200 p-4 text-white sm:p-6">
      <Card className="w-full max-w-lg gap-0 overflow-hidden rounded-2xl border-[#292929] bg-[#171717] py-0 sm:rounded-3xl">
        <CardHeader className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="text-xl font-medium text-white sm:text-2xl">
                Welcome Back
              </CardTitle>

              <CardDescription className="mt-2 text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
                Enter your email and password below to login to your account.
              </CardDescription>
            </div>

            <Link
              to="/register"
              className="shrink-0 text-sm font-medium text-white hover:underline sm:text-base">
              Sign Up
            </Link>
          </div>
        </CardHeader>

        <CardContent className="px-5 pb-5 sm:px-8 sm:pb-8">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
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
                type="email"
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
                type="password"
                placeholder="******"
                required
                className="h-12 rounded-xl border-2 border-[#404040] bg-[#202020] px-4 text-sm text-white sm:h-14 sm:text-base"
              />
            </div>

            <div className="border-t border-[#353535] pt-5 sm:pt-8">
              {error && (
                <p className="mb-4 text-sm text-red-400" role="alert">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-xl bg-white text-sm text-black hover:bg-gray-200 sm:h-14 sm:text-base">
                {loading ? "Logging in..." : "Login Now"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;

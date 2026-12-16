import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { Sparkles } from "lucide-react";
import { Button } from "./components/ui/button";
import api from "../api";
import GenerateContent from "./pages/GenerateContent";

function AuthScreen() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-col items-center text-center">
          <div className="flex mb-2 size-12 items-center justify-center rounded-xl bg-gray-800">
            <Sparkles className="size-6" color="white" />
          </div>
          <CardTitle className="text-2xl">Welcome to ContentAI</CardTitle>
          <CardDescription>
            Sign in or create an account to start generating content.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-3">
          <Button
            onClick={() => navigate("/login")}
            className="w-full bg-gray-800">
            Login
          </Button>
          <Button
            onClick={() => navigate("/register")}
            variant="outline"
            className="w-full">
            Register
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const result = await api.get("/api/auth/get-user");
        setLoading(false);
        setUser(result.data.user);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-2 border-muted border-t-blue-500" />
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" replace /> : <AuthScreen />}
      />
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={setUser} />
          )
        }
      />
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Register onLogin={setUser} />
          )
        }
      />
      <Route
        path="/dashboard"
        element={user ? <Dashboard onLogout={setUser} /> : <Navigate to="/" replace />}
      />
      <Route
        path="/generate"
        element={user ? <GenerateContent onLogout={setUser} /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;

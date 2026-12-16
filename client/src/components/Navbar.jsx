import { LogOut, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import api from "../../api";

const Navbar = ({ setUser }) => {
  const navigate = useNavigate();

  const handelLogout= async () => {
    try {
        await api.get("/api/auth/logout")
        setUser(null)
        navigate("/",{replace:true})
    } catch (error) {
        console.log(error)
    }
  }
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <div
          onClick={() => navigate("/dashboard")}
          className="flex shrink-0 items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg text-white bg-gray-800">
            <Sparkles className="size-5" />
          </div>
          <span className="text-base font-bold tracking-tight sm:text-lg">
            ContentAI
          </span>
        </div>
        <Button
          size="sm"
          onClick={handelLogout}
          className="flex items-center gap-1.5 px-2 sm:gap-2 sm:px-3 bg-gray-800">
          <LogOut className="size-4 shrink-0" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </nav>
    </header>
  );
};

export default Navbar;

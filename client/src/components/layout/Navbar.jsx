
import { Bell, Search, LogOut, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar bg-white border-b border-slate-200 px-6 sticky top-0 z-20">
      <div className="flex-1">
        <h2 className="text-lg font-bold text-slate-800">
          Workspace
        </h2>
      </div>

      <div className="flex-none flex items-center gap-3">
        

        <button className="btn btn-ghost btn-circle">
          <Bell size={20} />
        </button>

        <div className="hidden sm:flex items-center gap-2">
          <UserCircle size={24} />
          <span className="text-sm font-medium text-slate-700">
            {user?.name || "User"}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="btn btn-outline btn-sm"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;


import { Bell, Search, UserCircle } from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar bg-white border-b border-slate-200 px-6 sticky top-0 z-20">

      <div className="flex-1">
        <h2 className="text-lg font-bold text-slate-800">
          Workspace
        </h2>
      </div>

      <div className="flex-none flex items-center gap-4">

        <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3">
          <Search size={17} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search..."
            className="input input-ghost input-sm w-40 focus:outline-none"
          />
        </div>

        <button className="btn btn-ghost btn-circle">
          <Bell size={20} />
        </button>

        <button className="btn btn-ghost btn-circle">
          <UserCircle size={27} />
        </button>

      </div>
    </header>
  );
};

export default Navbar;

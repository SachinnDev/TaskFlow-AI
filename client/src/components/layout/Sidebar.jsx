
import {
  LayoutDashboard,
  FolderKanban,
  Plus,
  Sparkles
} from "lucide-react";

const Sidebar = ({ boards, onCreateBoard }) => {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 p-5 hidden md:flex flex-col">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-blue-600 text-white p-2 rounded-xl">
          <LayoutDashboard size={22} />
        </div>

        <h1 className="text-xl font-extrabold text-slate-800">
          TaskFlow<span className="text-blue-600"> AI</span>
        </h1>
      </div>

      {/* Navigation */}
      <p className="text-xs font-bold text-slate-400 uppercase mb-3">
        Workspace
      </p>

      <button className="flex items-center gap-3 bg-blue-50 text-blue-700 p-3 rounded-xl font-semibold">
        <LayoutDashboard size={19} />
        Dashboard
      </button>

      {/* Boards */}
      <div className="flex items-center justify-between mt-9 mb-3">
        <p className="text-xs font-bold text-slate-400 uppercase">
          My Boards
        </p>

        <button
          onClick={onCreateBoard}
          className="btn btn-ghost btn-xs"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="space-y-2 overflow-y-auto">
        {boards.map((board) => (
          <a
            key={board._id}
            href={`/board/${board._id}`}
            className="flex items-center gap-3 p-2 rounded-lg text-slate-600 hover:bg-slate-100 text-sm"
          >
            <FolderKanban size={17} />
            <span className="truncate">{board.title}</span>
          </a>
        ))}
      </div>

      {/* AI Feature */}
      <div className="mt-auto bg-blue-50 rounded-xl p-4">
        <Sparkles className="text-blue-600 mb-2" size={22} />

        <p className="font-bold text-sm text-slate-800">
          AI Insights
        </p>

        <p className="text-xs text-slate-500 mt-1">
          Get intelligent project summaries.
        </p>
      </div>

    </aside>
  );
};

export default Sidebar;

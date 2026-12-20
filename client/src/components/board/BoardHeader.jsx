
import { LayoutDashboard } from "lucide-react";

function BoardHeader({ board }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
          <LayoutDashboard size={24} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {board.title}
          </h1>
          <p className="text-sm text-slate-500">
            Manage your tasks and track your progress.
          </p>
        </div>
      </div>

      {board.description && (
        <p className="text-slate-500 text-sm mt-1">
          {board.description}
        </p>
      )}
    </div>
  );
}

export default BoardHeader;

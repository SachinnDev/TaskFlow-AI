
import { useEffect, useState } from "react";
import {
  Plus,
  FolderKanban,
  ArrowRight,
  Sparkles,
  LayoutDashboard,
} from "lucide-react";
import { Link } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import CreateBoardModal from "../components/board/CreateBoardModal";

const Dashboard = () => {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchBoards = async () => {
    try {
      setLoading(true);
      const response = await api.get("/boards");
      setBoards(response.data.data);
      setError("");
    } catch (error) {
      setError("Unable to load boards. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  const handleCreateBoard = async (boardData) => {
    try {
      const response = await api.post("/boards", boardData);
      setBoards((prev) => [response.data.data, ...prev]);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        boards={boards}
        onCreateBoard={() => setIsModalOpen(true)}
      />

      <main className="flex-1 min-w-0">
        <Navbar />

        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10">

          {/* Welcome Section */}
          <section className="relative overflow-hidden bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 mb-9 shadow-sm">
            <div className="absolute top-0 right-0 w-56 h-56 bg-blue-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3" />

            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-blue-600 text-sm font-semibold mb-3">
                  <Sparkles size={16} />
                  YOUR WORKSPACE
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
                  Welcome to TaskFlow AI
                </h1>

                <p className="text-slate-500 mt-2 max-w-lg">
                  Manage your projects, organize tasks and use AI to
                  understand your team's progress.
                </p>

                <div className="flex items-center gap-2 mt-5 text-sm text-slate-500">
                  <LayoutDashboard size={16} />
                  {boards.length} active project boards
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary shadow-md shadow-blue-200"
              >
                <Plus size={18} />
                Create Board
              </button>
            </div>
          </section>

          {/* Board Section */}
          <section>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Your Boards
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  All your projects in one place.
                </p>
              </div>

              <span className="badge badge-lg badge-ghost">
                {boards.length} projects
              </span>
            </div>

            {/* Loading */}
            {loading && (
              <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg text-primary" />
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="alert alert-error">
                <span>{error}</span>
                <button className="btn btn-sm" onClick={fetchBoards}>
                  Retry
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && boards.length === 0 && (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 sm:p-14 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                  <FolderKanban size={30} />
                </div>

                <h3 className="text-lg font-bold text-slate-800">
                  No boards yet
                </h3>

                <p className="text-slate-500 mt-2">
                  Create your first project board and start organizing tasks.
                </p>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn btn-primary mt-6"
                >
                  <Plus size={17} />
                  Create Your First Board
                </button>
              </div>
            )}

            {/* Board Cards */}
            {!loading && !error && boards.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {boards.map((board, index) => (
                  <Link
                    to={`/board/${board._id}`}
                    key={board._id}
                    className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            index % 3 === 0
                              ? "bg-blue-50 text-blue-600"
                              : index % 3 === 1
                              ? "bg-violet-50 text-violet-600"
                              : "bg-emerald-50 text-emerald-600"
                          }`}
                        >
                          <FolderKanban size={23} />
                        </div>

                        <span className="text-xs text-slate-400">
                          Project Board
                        </span>
                      </div>

                      <h3 className="font-bold text-lg text-slate-800 mt-5 group-hover:text-blue-600 transition-colors break-words">
                        {board.title}
                      </h3>

                      <p className="text-sm text-slate-500 mt-2 line-clamp-2 min-h-10">
                        {board.description || "No description provided."}
                      </p>

                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                        <span className="text-xs text-slate-400">
                          Open project
                        </span>

                        <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all">
                          <ArrowRight size={17} />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <CreateBoardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateBoard}
      />
    </div>
  );
};

export default Dashboard;

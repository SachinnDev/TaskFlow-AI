
import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import api from "../../services/api";

function AISummary({ boardId }) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.post(
        `/ai/boards/${boardId}/summary`
      );

      setSummary(response.data.summary);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to generate summary"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-5">
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="btn btn-primary btn-sm gap-2"
      >
        <Sparkles size={16} />
        {loading ? "Generating..." : "Generate AI Summary"}
      </button>

      {error && (
        <p className="text-error text-sm mt-3">{error}</p>
      )}

      {summary && (
        <div className="mt-4 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold flex items-center gap-2">
              <Sparkles size={18} className="text-primary" />
              AI Board Summary
            </h3>

            <button
              onClick={() => setSummary("")}
              className="btn btn-ghost btn-xs btn-square"
            >
              <X size={16} />
            </button>
          </div>

          <p className="text-sm text-slate-600 whitespace-pre-wrap leading-7">
            {summary}
          </p>
        </div>
      )}
    </div>
  );
}

export default AISummary;

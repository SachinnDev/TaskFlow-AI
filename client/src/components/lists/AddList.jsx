
import { useState } from "react";
import { Plus, X } from "lucide-react";

function AddList({ onAddList }) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle || saving) return;

    try {
      setSaving(true);
      await onAddList(trimmedTitle);
      setTitle("");
      setIsAdding(false);
    } finally {
      setSaving(false);
    }
  };

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="min-w-72 h-14 flex items-center gap-2 px-4 rounded-xl bg-slate-200/70 hover:bg-slate-200 text-slate-700 font-medium transition"
      >
        <Plus size={19} />
        Add another list
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="min-w-72 bg-white p-3 rounded-xl shadow-sm border border-slate-200"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter list title..."
        maxLength={100}
        autoFocus
        className="input input-bordered input-sm w-full"
      />

      <div className="flex items-center gap-2 mt-3">
        <button
          type="submit"
          disabled={!title.trim() || saving}
          className="btn btn-primary btn-sm"
        >
          {saving ? "Adding..." : "Add list"}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsAdding(false);
            setTitle("");
          }}
          className="btn btn-ghost btn-sm"
        >
          <X size={16} />
        </button>
      </div>
    </form>
  );
}

export default AddList;

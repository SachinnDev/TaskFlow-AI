
import { useState } from "react";
import { Plus, X } from "lucide-react";

function AddCard({ onAddCard }) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle || saving) return;

    try {
      setSaving(true);
      await onAddCard(trimmedTitle);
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
        className="w-full flex items-center gap-2 p-2 text-sm text-slate-500 hover:bg-slate-200 rounded-lg transition"
      >
        <Plus size={17} />
        Add a card
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2">
      <textarea
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title..."
        maxLength={200}
        autoFocus
        rows={3}
        className="textarea textarea-bordered w-full text-sm bg-white"
      />

      <div className="flex items-center gap-2 mt-2">
        <button
          type="submit"
          disabled={!title.trim() || saving}
          className="btn btn-primary btn-sm"
        >
          {saving ? "Adding..." : "Add card"}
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

export default AddCard;

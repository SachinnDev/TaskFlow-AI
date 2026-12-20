
import { useState } from "react";
import { X, Trash2 } from "lucide-react";

function CardModal({ card, onClose, onUpdate, onDelete }) {
  const [title, setTitle] = useState(card.title || "");
  const [description, setDescription] = useState(
    card.description || ""
  );
  const [priority, setPriority] = useState(
    card.priority || "medium"
  );
  const [dueDate, setDueDate] = useState(
    card.dueDate
      ? new Date(card.dueDate).toISOString().slice(0, 10)
      : ""
  );

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await onUpdate(card._id, {
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate || null
      });

      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not update task."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await onDelete(card._id);
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete task."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl">

        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-bold text-slate-800">
            Edit Task
          </h2>

          <button
            onClick={onClose}
            className="btn btn-ghost btn-sm btn-square"
            type="button"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">

          {error && (
            <div className="alert alert-error text-sm">
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="label">
              <span className="label-text font-medium">
                Task Title
              </span>
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              className="input input-bordered w-full"
              placeholder="Enter task title"
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-medium">
                Description
              </span>
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="textarea textarea-bordered w-full"
              placeholder="Describe your task..."
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-medium">
                Priority
              </span>
            </label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="select select-bordered w-full"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="label">
              <span className="label-text font-medium">
                Due Date
              </span>
            </label>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="input input-bordered w-full"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t">

            <button
              type="button"
              onClick={handleDelete}
              disabled={saving || deleting}
              className="btn btn-outline btn-error btn-sm"
            >
              <Trash2 size={16} />
              {deleting ? "Deleting..." : "Delete Task"}
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-ghost btn-sm"
                disabled={saving || deleting}
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={!title.trim() || saving || deleting}
                className="btn btn-primary btn-sm"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

export default CardModal;

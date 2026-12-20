
import { useState } from "react";
import { X } from "lucide-react";

const CreateBoardModal = ({ isOpen, onClose, onCreate }) => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    await onCreate({
      title: title.trim(),
      description: description.trim()
    });

    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <div className="modal modal-open">

      <div className="modal-box max-w-md">

        <div className="flex justify-between items-center mb-5">
          <h3 className="font-bold text-xl">
            Create New Board
          </h3>

          <button
            onClick={onClose}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          <label className="label">
            <span className="label-text font-semibold">
              Board Name
            </span>
          </label>

          <input
            type="text"
            placeholder="e.g. Website Development"
            className="input input-bordered w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label className="label mt-3">
            <span className="label-text font-semibold">
              Description
            </span>
          </label>

          <textarea
            placeholder="What is this project about?"
            className="textarea textarea-bordered w-full"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="modal-action">

            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={!title.trim()}
            >
              Create Board
            </button>

          </div>

        </form>

      </div>

      <div
        className="modal-backdrop"
        onClick={onClose}
      >
        <button>close</button>
      </div>

    </div>
  );
};

export default CreateBoardModal;

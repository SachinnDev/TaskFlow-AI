
import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { MoreHorizontal, ListTodo } from "lucide-react";
import {
  SortableContext,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

import AddCard from "../cards/AddCard";
import TaskCard from "../cards/TaskCard";

function ListColumn({
  list,
  onAddCard,
  onUpdateCard,
  onDeleteCard
}) {
  const [showMenu, setShowMenu] = useState(false);

  const cards = list.cards || [];

  const { setNodeRef, isOver } = useDroppable({
    id: list._id,
    data: {
      listId: list._id
    }
  });

  const handleAddCard = async (title) => {
    await onAddCard(list._id, title);
  };

  return (
    <div
      ref={setNodeRef}
      className={`min-w-72 w-72 shrink-0 rounded-xl p-3 border transition-colors ${
        isOver
          ? "bg-blue-50 border-blue-400"
          : "bg-slate-100 border-slate-200"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <ListTodo size={18} className="text-slate-500" />

          <h2 className="font-semibold text-slate-700">
            {list.title}
          </h2>

          <span className="badge badge-ghost badge-sm">
            {cards.length}
          </span>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu((prev) => !prev)}
            className="btn btn-ghost btn-xs btn-square"
          >
            <MoreHorizontal size={18} />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-8 z-10 bg-white shadow-lg border rounded-lg p-2 w-32">
              <p className="text-xs text-slate-500 px-2 py-1">
                List options
              </p>

              <button
                onClick={() => setShowMenu(false)}
                className="btn btn-ghost btn-xs w-full"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>

      <SortableContext
        items={cards.map((card) => card._id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-3 min-h-12">
          {cards.map((card) => (
            <TaskCard
              key={card._id}
              card={card}
              listId={list._id}
              onUpdate={onUpdateCard}
              onDelete={onDeleteCard}
            />
          ))}
        </div>
      </SortableContext>

      <div className="mt-3">
        <AddCard onAddCard={handleAddCard} />
      </div>
    </div>
  );
}

export default ListColumn;

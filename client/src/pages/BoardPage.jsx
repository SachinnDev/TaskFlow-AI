
import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import { ArrowLeft } from "lucide-react";
import api from "../services/api";

import BoardHeader from "../components/board/BoardHeader";
import ListColumn from "../components/lists/ListColumn";
import AddList from "../components/lists/AddList";
import AISummary from "../components/ai/AISummary";
import EditBoardModal from "../components/board/EditBoardModal";
function BoardPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [board, setBoard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dragError, setDragError] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const sensors = useSensors(
  useSensor(PointerSensor, {
    activationConstraint: {
      distance: 8,
    },
  })
);

  // Fetch board data
  const fetchBoard = useCallback(async () => {
    try {
      setError("");

      const response = await api.get(`/boards/${id}`);
      setBoard(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load this board."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBoard();
  }, [fetchBoard]);
  
  const handleUpdateBoard = async (boardId, updatedData) => {
  const response = await api.put(`/boards/${boardId}`, updatedData);

  setBoard((prevBoard) => ({
    ...prevBoard,
    ...response.data.data,
  }));
   };
  // Create a new list
  const handleAddList = async (title) => {
    const response = await api.post("/lists", {
      title,
      board: id
    });

    setBoard((prev) => ({
      ...prev,
      lists: [...prev.lists, response.data.data]
    }));
  };
  
  // Update an existing list
const handleUpdateList = async (listId, title) => {
  await api.put(`/lists/${listId}`, { title });

  setBoard((prev) => ({
    ...prev,
    lists: prev.lists.map((list) =>
      list._id === listId
        ? { ...list, title }
        : list
    )
  }));
};

  // Delete an existing list
  const handleDeleteList = async (listId) => {
    try {
      await api.delete(`/lists/${listId}`);

      setBoard((prev) => ({
        ...prev,
        lists: prev.lists.filter(
          (list) => list._id !== listId
        )
      }));
    } catch (err) {
      console.error("List deletion failed:", err);
      alert(
        err.response?.data?.message ||
        "Could not delete the list. Please try again."
      );
    }
  };

  // Create a new card
  const handleAddCard = async (listId, title) => {
    const response = await api.post("/cards", {
      title,
      list: listId
    });

    setBoard((prev) => ({
      ...prev,
      lists: prev.lists.map((list) =>
        list._id === listId
          ? {
              ...list,
              cards: [...(list.cards || []), response.data.data]
            }
          : list
      )
    }));
  };

  // Update an existing card
  const handleUpdateCard = async (cardId, updatedData) => {
    const response = await api.put(
      `/cards/${cardId}`,
      updatedData
    );

    const updatedCard = response.data.data;

    setBoard((prev) => ({
      ...prev,
      lists: prev.lists.map((list) => ({
        ...list,
        cards: (list.cards || []).map((card) =>
          card._id === cardId ? updatedCard : card
        )
      }))
    }));
  };

  // Delete an existing card
  const handleDeleteCard = async (cardId) => {
    await api.delete(`/cards/${cardId}`);

    setBoard((prev) => ({
      ...prev,
      lists: prev.lists.map((list) => ({
        ...list,
        cards: (list.cards || []).filter(
          (card) => card._id !== cardId
        )
      }))
    }));
  };

  // Handle drag and drop
  const handleDragEnd = async ({ active, over }) => {
    if (!over || !board) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    if (activeId === overId) return;

    const sourceListId = active.data.current?.listId;

    const targetListId =
      over.data.current?.listId ||
      board.lists.find(
        (list) => String(list._id) === overId
      )?._id;

    if (!sourceListId || !targetListId) return;

    const sourceList = board.lists.find(
      (list) => String(list._id) === String(sourceListId)
    );

    const targetList = board.lists.find(
      (list) => String(list._id) === String(targetListId)
    );

    if (!sourceList || !targetList) return;

    const sourceIndex = sourceList.cards.findIndex(
      (card) => String(card._id) === activeId
    );

    let newPosition;

    const targetCardIndex = targetList.cards.findIndex(
      (card) => String(card._id) === overId
    );

    if (targetCardIndex !== -1) {
      newPosition = targetCardIndex;

      if (
        String(sourceListId) === String(targetListId) &&
        sourceIndex < targetCardIndex
      ) {
        newPosition -= 1;
      }
    } else {
      newPosition = targetList.cards.length;

      if (
        String(sourceListId) === String(targetListId)
      ) {
        newPosition -= 1;
      }
    }

    if (
      String(sourceListId) === String(targetListId) &&
      sourceIndex === newPosition
    ) {
      return;
    }

    try {
      setDragError("");

      await api.patch(`/cards/${activeId}/move`, {
        targetListId,
        newPosition
      });

      await fetchBoard();
    } catch (err) {
      console.error("Card movement failed:", err);

      setDragError(
        err.response?.data?.message ||
        "Could not move the card. Please try again."
      );
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  // Error state
  if (error || !board) {
    return (
      <div className="min-h-screen grid place-items-center p-6">
        <div className="text-center">
          <p className="text-error mb-4">
            {error || "Board not found."}
          </p>

          <button
            onClick={() => navigate("/")}
            className="btn btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Main UI
  return (
    <div className="min-h-screen bg-slate-50">

      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center gap-3">
        <button
          onClick={() => navigate("/")}
          className="btn btn-ghost btn-sm"
        >
          <ArrowLeft size={18} />
          Dashboard
        </button>

        <span className="text-sm text-slate-400">
          / {board.title}
        </span>
      </header>

      <main className="p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
  <BoardHeader board={board} />

  <button
    onClick={() => setIsEditModalOpen(true)}
    className="btn btn-outline btn-sm"
  >
    Edit Board
  </button>
</div>

{isEditModalOpen && (
  <EditBoardModal
    board={board}
    onClose={() => setIsEditModalOpen(false)}
    onUpdate={handleUpdateBoard}
  />
)}

        {dragError && (
          <div className="alert alert-error mt-4">
            <span>{dragError}</span>

            <button
              className="btn btn-ghost btn-xs"
              onClick={() => setDragError("")}
            >
              Dismiss
            </button>
          </div>
        )}

        <AISummary boardId={id} />

        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragEnd={handleDragEnd}
        >
          <div className="flex items-start gap-5 overflow-x-auto pb-6 mt-6">

            {board.lists.map((list) => (
              <ListColumn
                key={list._id}
                list={list}
                onAddCard={handleAddCard}
                onUpdateCard={handleUpdateCard}
                onDeleteCard={handleDeleteCard}
                onDeleteList={handleDeleteList}
                onUpdateList={handleUpdateList}
              />
            ))}

            <AddList onAddList={handleAddList} />

          </div>
        </DndContext>
      </main>
    </div>
  );
}

export default BoardPage;

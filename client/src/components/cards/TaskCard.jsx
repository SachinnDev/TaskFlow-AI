
// import { useState } from "react";
// import { useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import { CalendarDays, GripVertical } from "lucide-react";
// import CardModal from "./CardModal";

// function TaskCard({ card, listId, onUpdate, onDelete }) {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//     isDragging
//   } = useSortable({
//     id: card._id,
//     data: {
//       listId
//     }
//   });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity: isDragging ? 0.5 : 1
//   };

//   return (
//     <>
//       <div
//         ref={setNodeRef}
//         style={style}
//         className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition"
//       >
//         <div className="flex items-start gap-2">

//           <button
//             type="button"
//             {...attributes}
//             {...listeners}
//             className="mt-0.5 text-slate-400 hover:text-slate-700 cursor-grab active:cursor-grabbing touch-none"
//             aria-label="Drag task"
//           >
//             <GripVertical size={17} />
//           </button>

//           <button
//             type="button"
//             onClick={() => setIsModalOpen(true)}
//             className="flex-1 min-w-0 text-left"
//           >
//             <p className="text-sm font-medium text-slate-800 break-words">
//               {card.title}
//             </p>

//             {card.description && (
//               <p className="text-xs text-slate-500 mt-2">
//                 {card.description}
//               </p>
//             )}

//             <div className="flex items-center justify-between gap-2 mt-3">
//               <span
//                 className={`badge badge-sm ${
//                   card.priority === "high"
//                     ? "badge-error"
//                     : card.priority === "low"
//                     ? "badge-success"
//                     : "badge-warning"
//                 }`}
//               >
//                 {card.priority || "medium"}
//               </span>

//               {card.dueDate && (
//                 <span className="flex items-center gap-1 text-xs text-slate-400">
//                   <CalendarDays size={13} />
//                   {new Date(card.dueDate).toLocaleDateString()}
//                 </span>
//               )}
//             </div>
//           </button>

//         </div>
//       </div>

//       {isModalOpen && (
//         <CardModal
//           card={card}
//           onClose={() => setIsModalOpen(false)}
//           onUpdate={onUpdate}
//           onDelete={onDelete}
//         />
//       )}
//     </>
//   );
// }

// export default TaskCard;
    

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CalendarDays, GripVertical } from "lucide-react";
import CardModal from "./CardModal";

function TaskCard({ card, listId, onUpdate, onDelete }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card._id,
    data: { listId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition || "transform 200ms ease",
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : "auto",
    position: "relative",
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className={`bg-white p-3 rounded-lg border border-slate-200 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing touch-pan-y ${
          isDragging ? "shadow-lg ring-2 ring-blue-300" : ""
        }`}
      >
        <div className="flex items-start gap-2">
          <GripVertical
            size={17}
            className="mt-0.5 text-slate-400 shrink-0"
          />

          <button
           type="button"
           onClick={() => setIsModalOpen(true)}
           className="flex-1 min-w-0 text-left cursor-pointer"
>
            <p className="text-sm font-medium text-slate-800 break-words">
              {card.title}
            </p>

            {card.description && (
              <p className="text-xs text-slate-500 mt-2">
                {card.description}
              </p>
            )}

            <div className="flex items-center justify-between gap-2 mt-3">
              <span
                className={`badge badge-sm ${
                  card.priority === "high"
                    ? "badge-error"
                    : card.priority === "low"
                    ? "badge-success"
                    : "badge-warning"
                }`}
              >
                {card.priority || "medium"}
              </span>

              {card.dueDate && (
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <CalendarDays size={13} />
                  {new Date(card.dueDate).toLocaleDateString()}
                </span>
              )}
            </div>
          </button>
        </div>
      </div>

      {isModalOpen && (
        <CardModal
          card={card}
          onClose={() => setIsModalOpen(false)}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      )}
    </>
  );
}

export default TaskCard;


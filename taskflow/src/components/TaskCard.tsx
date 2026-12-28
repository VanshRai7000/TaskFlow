import { useState } from "react";
import type { Task } from "../types/type.ts";
import "./TaskCard.css";

interface TaskcardProps {
  task: Task;
  onDelete: (id: string) => void;
  ontoggle: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
}

export function TaskCard({ task, onDelete, ontoggle, onEdit }: TaskcardProps) {
  // console.log("Inside TaskCard.tsx");

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);

  const handleSave = () => {
    const trimmedTitle = editedTitle.trim();

    if (trimmedTitle && trimmedTitle !== task.title) {
      onEdit(task.id, trimmedTitle);
    } else {
      setEditedTitle(task.title);
    }

    setIsEditing(false);
  };
  return (
    <article className={task.completed ? "task-item is-complete" : "task-item"}>
          <input
            type="checkbox"
            id={`task-${task.id}`}
            checked={task.completed}
            onChange={() => ontoggle(task.id)}
            aria-label={`Mark "${task.title}" ${task.completed ? "active" : "complete"}`}
          />
          {isEditing ? (
            <input
              className="task-edit-input"
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onBlur={handleSave}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleSave();
                if (event.key === "Escape") {
                  setEditedTitle(task.title);
                  setIsEditing(false);
                }
              }}
              autoFocus
            />
          ) : (
            <button
              type="button"
              className="task-title"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit task: ${task.title}`}
            >
              {task.title}
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            type="button"
            aria-label="Delete task"
            className="delete-btn"
          >
            <span aria-hidden="true">×</span>
          </button>
    </article>
  );
}

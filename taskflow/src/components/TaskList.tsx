/**
 * To Display the all input task.
 */

import type { Task } from "../types/type";
import { TaskCard } from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  totaltasks : number;
  onDelete: (id: string) => void;
  ontoggle: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
}

export function TaskList({ tasks, onDelete, ontoggle , totaltasks , onEdit}: TaskListProps) {
  // console.log("Inside TaskList.tsx");

  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">✦</span>
          <h3>{totaltasks === 0 ? "Start with one small step" : "Nothing in this view"}</h3>
          <p>
            {totaltasks === 0
              ? "Add a task above and give your day a little direction."
              : "Try another filter, or enjoy the clear space."}
          </p>
        </div>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            ontoggle={ontoggle}
            onEdit={onEdit}
          />
        ))
      )}
    </div>
  );
}

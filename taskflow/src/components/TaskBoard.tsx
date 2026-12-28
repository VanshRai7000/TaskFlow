import { useEffect } from "react";
import type { Task } from "../types/type";
import { TaskList } from "./TaskList";
import type { FilterType } from "./FilterBar";
import { FilterBar } from "./FilterBar";
import { AddTaskForm } from "./AddTaskForm";
import { useLocalStorage } from "../hooks/useLocalStorage";
import "./TaskBoard.css";

export function TaskBoard() {
  // const [tasks, setTasks] = useState<Task[]>([]);
  const [tasks, setTasks] = useLocalStorage<Task[]>("Taskflow-task", []);

  function addTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title,
      completed: false,
    };

    setTasks((previousTask) => [...previousTask, newTask]);
  }

  function deleteTask(id: string) {
    setTasks((previousTask) => previousTask.filter((t) => t.id !== id));
  }

  function toggleTask(id: string) {
    setTasks((previousTask) => {
      return previousTask.map((tasks) => {
        if (tasks.id === id) {
          return {
            ...tasks,
            completed: !tasks.completed,
          };
        }
        return tasks;
      });
    });
  }

  const handleEdit = (id: string, newTitle: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task,
      ),
    );
  };

  // console.log("Inside TaskBoard.tsx");

  const [filterr, setFilter] = useLocalStorage<FilterType>("All", "Active");

  const filteredTasks = tasks.filter((task) => {
    if (filterr === "Active") return !task.completed;
    if (filterr === "Done") return task.completed;

    return true;
  });

  // const completedCount = tasks.filter((task) => task.completed).length;
  // const activeCount = tasks.length - completedCount;

  useEffect(() => {
    document.title = `taskflow ${tasks.length}`;
  }, [tasks]);

  return (
    <div className="task-board">
      <section className="task-panel" aria-labelledby="tasks-heading">
        <div className="task-panel-heading">
          <div>
            <p className="eyebrow">YOUR LIST</p>
            <h2 id="tasks-heading">
              Tasks <span className="task-total">{tasks.length}</span>
            </h2>
          </div>
          {/* <p className="remaining-count">
            <span className="status-dot" aria-hidden="true" />
            {activeCount} {activeCount === 1 ? "task" : "tasks"} to go
          </p> */}
        </div>
        <AddTaskForm onAddTask={addTask} />
        <div className="list-toolbar">
          <span className="list-label">TASKS</span>
          <FilterBar filter={filterr} onFilterChange={setFilter} />
        </div>
        <TaskList
          tasks={filteredTasks}
          totaltasks={tasks.length}
          onDelete={deleteTask}
          ontoggle={toggleTask}
          onEdit={handleEdit}
        />
      </section>
      <p className="page-note">One thing at a time. You’re doing great.</p>
    </div>
  );
}

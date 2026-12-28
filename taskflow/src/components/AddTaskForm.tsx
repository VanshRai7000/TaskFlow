import { useState } from "react";

interface AddTaskFormProps {
  onAddTask: (title: string) => void;
}

export function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  const [title, setTitle] = useState("");
  const handleInput = () => {
    if (title.trim() === "") return;
    onAddTask(title.trim());
    setTitle("");
  };
  return (
    <form className="add-task-form" onSubmit={(event) => {
      event.preventDefault();
      handleInput();
    }}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs your attention?"
        aria-label="New task"
      />
      <button type="submit"><span aria-hidden="true">+</span> Add task</button>
    </form>
  );
}

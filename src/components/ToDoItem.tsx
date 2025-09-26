import { useEffect, useState } from "react";
import type { ToDo } from "../type";

interface Props {
  todo: ToDo;
}
const ToDoItem = ({ todo }: Props) => {
  const [text, setText] = useState(todo.text);

  // Sync local state when todo.text changes
  useEffect(() => {
    setText(todo.text);
  }, [todo.text]);

  return (
    <div className="flex items-center gap-3 p-2 border rounded-lg">
      {/* Toggle completed */}
      <input
        type="checkbox"
        checked={todo.completed}
        // onChange={() => onToggle(todo.id)}
        className="w-4 h-4"
      />

      {/* Editable input */}
      <input
        onChange={(e) => setText(e.target.value)}
        type="text"
        value={text}
        className={`flex-1 px-2 py-1 border rounded ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
      />

      {/* Save button */}
      <button
        // onClick={handleSave}
        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Save
      </button>

      {/* Delete button */}
      <button
        // onClick={() => onDelete(todo.id)}
        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Delete
      </button>
    </div>
  );
};

export default ToDoItem;

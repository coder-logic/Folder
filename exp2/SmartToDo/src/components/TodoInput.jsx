import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoInput() {
  const [text, setText] = useState("");
  const { addTask } = useContext(TodoContext);

  const handleAdd = () => {
    addTask(text);
    setText("");
  };

  return (
    <div className="flex justify-center gap-2 mt-6">
      <input
        type="text"
        placeholder="Enter new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="px-4 py-2 rounded-lg w-64 outline-none text-gray-800"
      />
      <button
        onClick={handleAdd}
        className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition"
      >
        Add
      </button>
    </div>
  );
}

import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoList() {
  const { tasks, toggleTask, deleteTask, clearAll } = useContext(TodoContext);

  return (
    <div className="mt-8 w-full max-w-md mx-auto bg-white/10 p-6 rounded-2xl backdrop-blur-lg border border-white/20">
      {tasks.length === 0 ? (
        <p className="text-center text-gray-300">No tasks yet. Add one!</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex justify-between items-center bg-indigo-600/30 rounded-lg px-4 py-2 hover:bg-indigo-700/40 transition"
            >
              <span
                onClick={() => toggleTask(task.id)}
                className={`cursor-pointer ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.text}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-400 hover:text-red-500 transition"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>
      )}

      {tasks.length > 0 && (
        <button
          onClick={clearAll}
          className="mt-4 bg-red-500 hover:bg-red-600 text-white w-full py-2 rounded-lg transition"
        >
          Clear All
        </button>
      )}
    </div>
  );
}

Perfect ✅ — let’s make a React To-Do App that uses the core React Hooks:

useState → to store tasks

useEffect → to sync tasks with localStorage

useContext → to share task data globally

a Custom Hook (useLocalStorage) → to abstract saving/loading logic

🧠 App Overview

Name: SmartTodo
Goal: Demonstrate Hooks in action with clean, modern UI
Tech: React + Tailwind CSS

⚙ Folder Structure
src/
 ├── App.jsx
 ├── context/TodoContext.jsx
 ├── hooks/useLocalStorage.js
 ├── components/TodoInput.jsx
 ├── components/TodoList.jsx
 ├── main.jsx
 └── index.css

1️⃣ context/TodoContext.jsx

We’ll store tasks and actions globally.

import { createContext, useState, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [storedTasks, saveTasks] = useLocalStorage("todos", []);
  const [tasks, setTasks] = useState(storedTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (text) => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const clearAll = () => setTasks([]);

  return (
    <TodoContext.Provider value={{ tasks, addTask, toggleTask, deleteTask, clearAll }}>
      {children}
    </TodoContext.Provider>
  );
};

2️⃣ hooks/useLocalStorage.js

Our custom hook to persist state easily.

import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const storedValue = JSON.parse(localStorage.getItem(key) || "null");
  const [value, setValue] = useState(storedValue || initialValue);

  const saveValue = (val) => {
    setValue(val);
    localStorage.setItem(key, JSON.stringify(val));
  };

  return [value, saveValue];
}

3️⃣ components/TodoInput.jsx

Handles adding new todos.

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

4️⃣ components/TodoList.jsx

Displays all todos with interactivity.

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

5️⃣ App.jsx

Combines everything.

import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 text-white">
      <h1 className="text-4xl font-bold mb-6">📝 SmartTodo</h1>
      <TodoInput />
      <TodoList />
    </div>
  );
}

6️⃣ main.jsx

Wraps app with context provider.

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { TodoProvider } from "./context/TodoContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TodoProvider>
      <App />
    </TodoProvider>
  </React.StrictMode>
);

7️⃣ index.css

(Just enable Tailwind)

@tailwind base;
@tailwind components;
@tailwind utilities;

🚀 Run it
npm run dev

💡 Hooks Summary
Hook	Where Used	Purpose
useState	Manage todos and input	State handling
useEffect	Auto-sync to localStorage	Side effects
useContext	Share todos globally	Global state
Custom Hook (useLocalStorage)	Persist todos	Reusable logic
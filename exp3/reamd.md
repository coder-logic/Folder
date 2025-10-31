Perfect 👏 — let’s build a simple React web app that demonstrates complex state management using the Context API (Redux-like behavior but lightweight).

We’ll make a “Counter + Theme Manager App” — it manages two different pieces of state (count + theme) globally and shows how to:

Share data across components

Update nested state centrally

Use Context to mimic Redux-like global state management

⚡ App Overview

App name: GlobalStateDemo
Hooks used:

useReducer (for complex state transitions)

useContext (for global access)

We’ll manage:

A counter (increment/decrement/reset)

A theme (light/dark toggle)

🏗 Folder Structure
src/
 ├── App.jsx
 ├── context/GlobalContext.jsx
 ├── components/Counter.jsx
 ├── components/ThemeToggle.jsx
 ├── main.jsx
 └── index.css

🧠 1️⃣ context/GlobalContext.jsx

We’ll create a global store using useReducer + useContext.

import { createContext, useReducer } from "react";

// --- Initial Global State ---
const initialState = {
  count: 0,
  theme: "light",
};

// --- Reducer Function ---
function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    case "RESET":
      return { ...state, count: 0 };
    case "TOGGLE_THEME":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };
    default:
      return state;
  }
}

// --- Context Creation ---
export const GlobalContext = createContext();

// --- Provider Component ---
export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};

🎛️ 2️⃣ components/Counter.jsx

Displays and updates the counter globally.

import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

export default function Counter() {
  const { state, dispatch } = useContext(GlobalContext);

  return (
    <div className="text-center bg-white/10 p-6 rounded-xl backdrop-blur-md border border-white/20">
      <h2 className="text-2xl font-semibold mb-4">Counter</h2>
      <p className="text-5xl font-bold mb-6">{state.count}</p>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => dispatch({ type: "DECREMENT" })}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
        >
          ➖
        </button>
        <button
          onClick={() => dispatch({ type: "RESET" })}
          className="bg-gray-400 hover:bg-gray-500 px-4 py-2 rounded-lg"
        >
          🔁
        </button>
        <button
          onClick={() => dispatch({ type: "INCREMENT" })}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg"
        >
          ➕
        </button>
      </div>
    </div>
  );
}

🎨 3️⃣ components/ThemeToggle.jsx

Toggles global theme mode (light/dark).

import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

export default function ThemeToggle() {
  const { state, dispatch } = useContext(GlobalContext);

  return (
    <div className="text-center mt-6">
      <p className="mb-2">Current Theme: 
        <span className="font-semibold"> {state.theme}</span>
      </p>
      <button
        onClick={() => dispatch({ type: "TOGGLE_THEME" })}
        className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition"
      >
        Toggle Theme 🌗
      </button>
    </div>
  );
}

💻 4️⃣ App.jsx

Combines the global context with components.

import { useContext } from "react";
import Counter from "./components/Counter";
import ThemeToggle from "./components/ThemeToggle";
import { GlobalContext } from "./context/GlobalContext";

export default function App() {
  const { state } = useContext(GlobalContext);

  const bgClass =
    state.theme === "light"
      ? "bg-gradient-to-r from-blue-200 to-indigo-300 text-gray-900"
      : "bg-gradient-to-r from-gray-900 to-indigo-900 text-white";

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center transition-all duration-500 ${bgClass}`}
    >
      <h1 className="text-4xl font-bold mb-6">🌍 Global State Demo</h1>
      <Counter />
      <ThemeToggle />
      <p className="mt-10 text-sm opacity-75">
        Managed by <code>useReducer + useContext</code>
      </p>
    </div>
  );
}

🪄 5️⃣ main.jsx

Wrap your app in the global provider.

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { GlobalProvider } from "./context/GlobalContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GlobalProvider>
      <App />
    </GlobalProvider>
  </React.StrictMode>
);

🎨 6️⃣ index.css

Enable Tailwind CSS (if using CDN, include it in index.html):

@tailwind base;
@tailwind components;
@tailwind utilities;


or simply include CDN inside your index.html:

<script src="https://cdn.tailwindcss.com"></script>

🚀 Run It
npm run dev


Then open your browser — you’ll see:

A counter with increment/decrement/reset buttons

A theme toggle button switching between dark and light mode

All states globally managed (just like Redux)

🧩 Summary of Concepts
Concept	Hook Used	Purpose
Global store	useContext	Share data globally
Complex state updates	useReducer	Centralized reducer logic
Multiple states (count + theme)	useReducer	One global object
Redux-like dispatching	dispatch({ type: ... })	Update state predictably
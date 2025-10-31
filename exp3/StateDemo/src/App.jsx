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

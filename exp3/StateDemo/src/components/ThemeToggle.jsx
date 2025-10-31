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

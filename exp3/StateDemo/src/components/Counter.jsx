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

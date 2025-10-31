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

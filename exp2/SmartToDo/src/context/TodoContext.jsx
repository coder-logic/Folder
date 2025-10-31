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

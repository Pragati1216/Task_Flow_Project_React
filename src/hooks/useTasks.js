import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";


const STORAGE_KEY = "taskflow_tasks";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setTasks(JSON.parse(stored));
    } else {
      setTasks([
        { id: uuid(), title: "Complete report", priority: "high", status: "pending", dueDate: "2025-02-15" },
        { id: uuid(), title: "Buy groceries", priority: "low", status: "completed", dueDate: "2025-01-30" }
      ]);
    }
  }, []);

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) =>
    setTasks([...tasks, { ...task, id: uuid(), status: "pending" }]);

  const updateTask = (updated) =>
    setTasks(tasks.map(t => (t.id === updated.id ? updated : t)));

  const deleteTask = (id) =>
    setTasks(tasks.filter(t => t.id !== id));

  const toggleStatus = (id) =>
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status: t.status === "pending" ? "completed" : "pending" } : t
    ));

  return { tasks, addTask, updateTask, deleteTask, toggleStatus };
}

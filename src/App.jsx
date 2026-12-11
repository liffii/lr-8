import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoFilters from "./components/TodoFilters.jsx";
import TodoList from "./components/TodoList.jsx";
import { readStoredTodos, saveTodos } from "./utils/todoStorage.js";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState(readStoredTodos);
  const [filter, setFilter] = useState("all");
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      saveTodos(todos);
      setStorageError("");
    } catch {
      setStorageError("Не удалось сохранить задачи в браузере");
    }
  }, [todos]);

  function addTodo(text) {
    const todo = { id: crypto.randomUUID(), text, completed: false };
    setTodos((current) => [...current, todo]);
  }

  function toggleTodo(id) {
    setTodos((current) => current.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  function deleteTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  function editTodo(id, text) {
    setTodos((current) => current.map((todo) =>
      todo.id === id ? { ...todo, text } : todo
    ));
  }

  function clearCompleted() {
    setTodos((current) => current.filter((todo) => !todo.completed));
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <main className="app">
      <h1>Список задач</h1>
      <TodoForm onAdd={addTodo} />
      {storageError && <p role="alert">{storageError}</p>}
      <TodoFilters filter={filter} onChange={setFilter} activeCount={activeCount}
        completedCount={todos.length - activeCount} onClearCompleted={clearCompleted} />
      <TodoList todos={filteredTodos} filter={filter} totalCount={todos.length}
        onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
    </main>
  );
}

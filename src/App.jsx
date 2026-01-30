import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import ConfirmDialog from "./components/ConfirmDialog";
import useTasks from "./hooks/useTasks";

//  HOME PAGE
function Home({
  tasks,
  onEdit,
  onDelete,
  onToggle,
  search,
  setSearch,
  filter,
  setFilter,
  message,
}) {
  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9">
          {message && (
            <div className="alert alert-success text-center shadow-sm">
              {message}
            </div>
          )}

          <div className="card shadow p-4">
            <SearchBar search={search} setSearch={setSearch} />
            <FilterButtons filter={filter} setFilter={setFilter} />
            <TaskList
              tasks={tasks}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggle={onToggle}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

//  ADD /  EDIT PAGE
function AddEditPage({ tasks, onSave }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const taskToEdit = tasks.find((t) => String(t.id) === String(id));

  return (
    <TaskForm
      task={taskToEdit}
      onSave={(task) => {
        onSave(task);
        navigate("/");
      }}
      onClose={() => navigate("/")}
    />
  );
}

//  MAIN APP
function App() {
  const { tasks, addTask, updateTask, deleteTask, toggleStatus } = useTasks();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [deleteId, setDeleteId] = useState(null);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    document.body.className = darkMode ? "bg-dark text-light" : "bg-light";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // FILTER + SEARCH TOGETHER
  const filtered = tasks
    .filter((t) => filter === "all" || t.status === filter)
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  // SAVE HANDLER
  const handleSave = (task) => {
    if (task.id) {
      updateTask(task);
      setMessage("Task updated successfully!");
    } else {
      addTask(task);
      setMessage("Task added successfully!");
    }
  };

  // DELETE CONFIRM
  const confirmDelete = () => {
    deleteTask(deleteId);
    setMessage("Task deleted successfully!");
    setDeleteId(null);
  };

  // AUTO HIDE SUCCESS MESSAGE
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 2500);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-primary px-4 shadow-sm">
        <span className="navbar-brand fs-4 fw-semibold">TaskFlow</span>

        <button className="btn btn-light" onClick={() => navigate("/add")}
          style={{marginLeft:"900px"}}>
          + Add Task
        </button>

        <button
          className="btn btn-outline-light ms-2"
          onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              tasks={filtered}
              onEdit={(task) => navigate(`/edit/${task.id}`)}
              onDelete={(id) => setDeleteId(id)}
              onToggle={toggleStatus}
              search={search}
              setSearch={setSearch}
              filter={filter}
              setFilter={setFilter}
              message={message}
            />
          }
        />

        <Route
          path="/add"
          element={<AddEditPage tasks={tasks} onSave={handleSave} />}
        />
        <Route
          path="/edit/:id"
          element={<AddEditPage tasks={tasks} onSave={handleSave} />}
        />
      </Routes>

      {/*  DELETE CONFIRM MODAL */}
      {deleteId && (
        <ConfirmDialog
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </>
  );
}

export default App;

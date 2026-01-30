import { useState, useEffect } from "react";

export default function TaskForm({ task, onSave, onClose }) {
  const emptyForm = {
    title: "",
    description: "",
    priority: "",
    dueDate: "",
    tag: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const today = new Date().toISOString().split("T")[0];

  // 🔹 Load task data when editing
  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        priority: task.priority || "",
        dueDate: task.dueDate || "",
        tag: task.tag || ""
      });
    } else {
      setForm(emptyForm);
    }
  }, [task]);

  // 🔹 Validation
  const validate = () => {
    let e = {};

    if (!form.title.trim()) e.title = "Title is required";
    else if (form.title.trim().length < 3)
      e.title = "Title must be at least 3 characters";

    if (!form.priority) e.priority = "Please select a priority";

    if (form.dueDate && form.dueDate < today)
      e.dueDate = "Due date cannot be in the past";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // 🔹 Preserve id & status if editing
    onSave({
      ...task,          // keeps id & status
      ...form
    });
  };

  return (
    <div className="modal show d-block bg-dark bg-opacity-50">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow-lg border-0">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">
              {task ? "Update Task" : "Add New Task"}
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="modal-body px-4 py-3">

              {/* Title */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Task Title</label>
                <input
                  type="text"
                  className={`form-control ${errors.title ? "is-invalid" : ""}`}
                  value={form.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                />
                {errors.title && <div className="invalid-feedback">{errors.title}</div>}
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={form.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                />
              </div>

              {/* Priority */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Priority</label>
                <select
                  className={`form-select ${errors.priority ? "is-invalid" : ""}`}
                  value={form.priority}
                  onChange={(e) => handleChange("priority", e.target.value)}
                >
                  <option value="">Choose priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                {errors.priority && <div className="invalid-feedback">{errors.priority}</div>}
              </div>

              {/* Tag */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Category</label>
                <select
                  className="form-select"
                  value={form.tag}
                  onChange={(e) => handleChange("tag", e.target.value)}
                >
                  <option value="">Select Category</option>
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Shopping">Shopping</option>
                </select>
              </div>

              {/* Due Date */}
              <div className="mb-2">
                <label className="form-label fw-semibold">Due Date</label>
                <input
                  type="date"
                  min={today}
                  className={`form-control ${errors.dueDate ? "is-invalid" : ""}`}
                  value={form.dueDate}
                  onChange={(e) => handleChange("dueDate", e.target.value)}
                />
                {errors.dueDate && <div className="invalid-feedback">{errors.dueDate}</div>}
              </div>

            </div>

            <div className="modal-footer px-4 py-3">
              <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary px-4">
                {task ? "Update Task" : "Save Task"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  const colors = {
    high: "danger",
    medium: "warning",
    low: "success"
  };

  const isCompleted = task.status === "completed";
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    !isCompleted;

  return (
    <div
      className={`card mb-3 shadow-sm border-0 ${
        isOverdue ? "border border-danger" : ""
      } ${isCompleted ? "opacity-75" : ""}`}
    >
      <div className="card-body d-flex justify-content-between align-items-start flex-wrap">

        {/* LEFT SIDE */}
        <div className="d-flex align-items-start gap-2">

          {/* Checkbox */}
          <input
            type="checkbox"
            className="form-check-input mt-1"
            checked={isCompleted}
            onChange={() => onToggle(task.id)}
          />

          <div>
            {/* Title */}
            <div
              className={`fw-semibold ${
                isCompleted ? "text-decoration-line-through text-muted" : ""
              }`}
            >
              {task.title}
            </div>

            {/* Description */}
            {task.description && (
              <div className="small text-muted">{task.description}</div>
            )}

            {/* Due Date */}
            {task.dueDate && (
              <div className={`small ${isOverdue ? "text-danger fw-semibold" : "text-muted"}`}>
                Due: {task.dueDate} {isOverdue && " (Overdue)"}
              </div>
            )}

            {/* Tag */}
            {task.tag && (
              <span className="badge bg-secondary mt-1 me-1">{task.tag}</span>
            )}

            {/* Priority Badge */}
            <span className={`badge bg-${colors[task.priority]} mt-1`}>
              {task.priority.toUpperCase()}
            </span>
          </div>
        </div>

        {/* RIGHT SIDE BUTTONS */}
        <div className="d-flex gap-2 mt-2 mt-md-0">
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}

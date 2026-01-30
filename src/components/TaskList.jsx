import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks = [], onEdit, onDelete, onToggle, search }) => {

  // 🔹 EMPTY STATES
  if (tasks.length === 0) {
    return (
      <div className="text-center py-4">
        {search ? (
          <p className="text-muted fs-5">No tasks found for your search</p>
        ) : (
          <p className="text-muted fs-5">No tasks yet. Add your first task!</p>
        )}
      </div>
    );
  }

  return (
    <div className="list-group mt-3 shadow-sm">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
};

export default TaskList;

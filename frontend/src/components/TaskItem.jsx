import React from 'react';
import { TASK_STATUS } from '../utils/constants';

export default function TaskItem({ task, onToggle, onDelete }) {
  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this task?')) onDelete(task.id);
  };

  return (
    <li className={`task-item ${task.status === TASK_STATUS.COMPLETED ? 'completed' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.status === TASK_STATUS.COMPLETED}
          onChange={() => onToggle(task.id, task.status)}
        />
        <span className="checkmark" />
      </label>
      <div className="task-body">
        <span className="task-title">{task.title}</span>
        {task.description && <span className="task-desc">{task.description}</span>}
        <span className="task-meta">
          {new Date(task.created_at).toLocaleDateString()} · {task.status}
        </span>
      </div>
      <button
        type="button"
        className="task-delete"
        onClick={handleDelete}
        title="Delete task"
        aria-label="Delete task"
      >
        ×
      </button>
    </li>
  );
}

import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, loading, onToggle, onDelete }) {
  if (loading) return <p className="task-list-loading">Loading tasks…</p>;
  if (!tasks.length) return <p className="task-list-empty">No tasks yet. Add one above.</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

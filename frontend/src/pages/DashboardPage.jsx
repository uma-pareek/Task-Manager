import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import AddTaskForm from '../components/AddTaskForm';
import TaskFilters from '../components/TaskFilters';
import TaskList from '../components/TaskList';
import '../styles/dashboard.css';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const {
    tasks,
    loading,
    error,
    filter,
    setFilter,
    filterOptions,
    addTask,
    toggleStatus,
    removeTask,
  } = useTasks(logout);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Tasks</h1>
          <p className="user-info">
            Signed in as <strong>{user?.username}</strong>
          </p>
        </div>
        <button type="button" className="btn btn-ghost" onClick={logout}>
          Log out
        </button>
      </header>

      <main className="dashboard-main">
        <AddTaskForm onAdd={addTask} />
        <TaskFilters
          filter={filter}
          filterOptions={filterOptions}
          onFilterChange={setFilter}
        />
        {error && <p className="error">{error}</p>}
        <TaskList
          tasks={tasks}
          loading={loading}
          onToggle={toggleStatus}
          onDelete={removeTask}
        />
      </main>
    </div>
  );
}

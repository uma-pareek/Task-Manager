import { useState, useEffect, useCallback } from 'react';
import * as tasksApi from '../api/tasks';
import { FILTER_OPTIONS } from '../utils/constants';

const DEFAULT_FILTER = 'all';

export function useTasks(logoutOnUnauthorized) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const statusParam = filter === DEFAULT_FILTER ? undefined : filter;

  const refetch = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const list = await tasksApi.getTasks(statusParam);
      if (list === null && typeof logoutOnUnauthorized === 'function') {
        logoutOnUnauthorized();
        return;
      }
      setTasks(list ?? []);
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [statusParam, logoutOnUnauthorized]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const addTask = useCallback(async (title, description) => {
    const created = await tasksApi.createTask(title, description);
    setTasks((prev) => [created, ...prev]);
    return created;
  }, []);

  const toggleStatus = useCallback(async (id, currentStatus) => {
    const next = currentStatus === 'Completed' ? 'Pending' : 'Completed';
    const updated = await tasksApi.updateTaskStatus(id, next);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    return updated;
  }, []);

  const removeTask = useCallback(async (id) => {
    await tasksApi.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const filteredTasks = filter === DEFAULT_FILTER ? tasks : tasks.filter((t) => t.status === filter);

  return {
    tasks: filteredTasks,
    loading,
    error,
    filter,
    setFilter,
    filterOptions: FILTER_OPTIONS,
    refetch,
    addTask,
    toggleStatus,
    removeTask,
  };
}

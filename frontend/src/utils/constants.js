export const TASK_STATUS = {
  PENDING: 'Pending',
  COMPLETED: 'Completed',
};

export const FILTER_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: TASK_STATUS.PENDING, label: 'Pending' },
  { value: TASK_STATUS.COMPLETED, label: 'Completed' },
];

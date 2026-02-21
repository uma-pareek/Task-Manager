import React from 'react';

export default function TaskFilters({ filter, filterOptions, onFilterChange }) {
  return (
    <div className="filters">
      {filterOptions.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={`filter-btn ${filter === value ? 'active' : ''}`}
          onClick={() => onFilterChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

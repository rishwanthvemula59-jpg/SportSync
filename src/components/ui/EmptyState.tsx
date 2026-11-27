import React from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-title">{title}</div>
      <p>{description}</p>
    </div>
  );
};

import React from 'react';

type StatusTone = 'available' | 'reserved' | 'occupied' | 'error';

interface StatusLabelProps {
  tone: StatusTone;
  label: string;
}

export const StatusLabel: React.FC<StatusLabelProps> = ({ tone, label }) => {
  return <span className={`status-label status-${tone}`}>{label}</span>;
};

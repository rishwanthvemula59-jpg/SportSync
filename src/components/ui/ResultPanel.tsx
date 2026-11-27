import React from 'react';

interface ResultPanelProps {
  label: string;
  value: string;
  support: string;
  note?: string;
}

export const ResultPanel: React.FC<ResultPanelProps> = ({
  label,
  value,
  support,
  note,
}) => {
  return (
    <div className="result-panel" aria-live="polite">
      <div className="result-label">{label}</div>
      <div className="result-value">{value}</div>
      <div className="result-support">{support}</div>
      {note && <div className="result-note">{note}</div>}
    </div>
  );
};

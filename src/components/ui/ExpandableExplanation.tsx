import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ExpandableExplanationProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export const ExpandableExplanation: React.FC<ExpandableExplanationProps> = ({
  title,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="expandable">
      <button
        type="button"
        className="expandable-trigger"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{title}</span>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      {open && <div className="expandable-body">{children}</div>}
    </div>
  );
};

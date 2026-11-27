import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle }) => {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {subtitle && <span className="section-heading-sub">{subtitle}</span>}
    </div>
  );
};

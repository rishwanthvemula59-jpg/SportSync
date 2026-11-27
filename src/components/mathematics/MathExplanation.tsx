import React from 'react';
import type { MathStep } from '../../types/tournament';

interface MathExplanationProps {
  title?: string;
  concept: string;
  formula: string;
  substituted: string;
  steps: MathStep[];
  result: string;
  practicalExplanation: string;
}

export const MathExplanation: React.FC<MathExplanationProps> = ({
  title = 'Mathematical Calculation',
  concept,
  formula,
  substituted,
  steps,
  result,
  practicalExplanation,
}) => {
  return (
    <section className="math-card" aria-label={title}>
      <div className="math-card-header">
        <h3 className="math-card-title">{title}</h3>
        <span className="status-label status-available">{concept}</span>
      </div>

      <div className="math-formula-block">
        <div className="math-formula-label">Formula</div>
        <div className="math-formula-expr">{formula}</div>
      </div>

      <div className="math-formula-block">
        <div className="math-formula-label">Substituted Values</div>
        <div className="math-formula-expr">{substituted}</div>
      </div>

      <ol className="math-steps-list">
        {steps.map((step, index) => (
          <li key={`${step.expression}-${index}`} className="math-step-item">
            <span className="math-step-expr">{step.expression}</span>
            {step.explanation && (
              <span className="math-step-note">{step.explanation}</span>
            )}
          </li>
        ))}
        <li className="math-step-item">
          <span className="math-step-expr">Result: {result}</span>
        </li>
      </ol>

      <p className="math-practical">{practicalExplanation}</p>
    </section>
  );
};

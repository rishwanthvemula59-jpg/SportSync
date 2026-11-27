import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useTournament } from '../context/TournamentContext';
import { findAvailableGround, validatePositiveInteger } from '../utils/mathematics';
import { PageHeader } from '../components/layout/PageHeader';
import { NumberInput } from '../components/ui/NumberInput';
import { Button } from '../components/ui/Button';
import { ResultPanel } from '../components/ui/ResultPanel';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GroundCard } from '../components/cricket/GroundCard';
import { MathExplanation } from '../components/mathematics/MathExplanation';

export const GroundAllocation: React.FC = () => {
  const {
    state,
    assignMatchToGround,
    completeMatchOnGround,
    toggleGroundOccupiedDemo,
    resetGrounds,
  } = useTournament();

  const [matchInput, setMatchInput] = useState('7');
  const [matchNumber, setMatchNumber] = useState(7);
  const [matchError, setMatchError] = useState<string | null>(null);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const allocation = findAvailableGround(matchNumber, state.grounds);
  const isDuplicateMatch = state.grounds.some(
    (g) => g.assignedMatch === matchNumber
  );

  const handleFindGround = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(matchInput);
    const err = validatePositiveInteger(val, 'Match number', 1, 500);
    setMatchError(err);
    setFeedbackError(null);
    if (err) return;
    setMatchNumber(val);
  };

  const handleAssignMatch = () => {
    const val = Number(matchInput);
    const err = validatePositiveInteger(val, 'Match number', 1, 500);
    setMatchError(err);
    if (err) return;

    if (val !== matchNumber) {
      setMatchNumber(val);
    }

    if (state.grounds.some((g) => g.assignedMatch === val)) {
      setFeedbackError(`Match ${val} is already assigned to a ground.`);
      return;
    }

    const freshCheck = findAvailableGround(val, state.grounds);
    if (freshCheck.allocatedGround === null) {
      setFeedbackError('All grounds are currently occupied or reserved.');
      return;
    }

    setFeedbackError(null);
    assignMatchToGround(freshCheck.allocatedGround, val);
  };

  const handleReset = () => {
    resetGrounds();
    setMatchInput('7');
    setMatchNumber(7);
    setMatchError(null);
    setFeedbackError(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Module 04 · Modulo & Sequential Fallback"
        title="The right ground for every match."
        description="Allocate matches using a repeating mathematical sequence and ground availability."
      />

      <div className="workspace-grid">
        {/* 2x2 Grounds Visualization */}
        <div className="workspace-panel">
          <SectionHeading
            title="Tournament Grounds"
            subtitle={`Checked order: ${allocation.checkedOrder
              .map((id) => `G${id}`)
              .join(' → ')}`}
          />

          <div className="grounds-grid">
            {state.grounds.map((ground) => (
              <GroundCard
                key={ground.id}
                ground={ground}
                isPreferred={ground.id === allocation.preferredGround}
                isSelected={ground.id === allocation.allocatedGround}
                onToggleDemoOccupied={toggleGroundOccupiedDemo}
                onCompleteMatch={completeMatchOnGround}
              />
            ))}
          </div>
        </div>

        {/* Controls & Results */}
        <div className="workspace-sidebar">
          <form className="workspace-panel" onSubmit={handleFindGround} noValidate>
            <SectionHeading title="Match Allocation" />
            <NumberInput
              id="match-number-input"
              label="Match Number"
              value={matchInput}
              onChange={(val) => {
                setMatchInput(val);
                setFeedbackError(null);
              }}
              min={1}
              max={500}
              error={matchError}
            />

            {feedbackError && (
              <p className="field-error" role="alert" style={{ marginTop: '8px' }}>
                {feedbackError}
              </p>
            )}

            <div className="btn-row" style={{ marginTop: '20px' }}>
              <Button type="submit" variant="secondary">
                Find Ground
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={handleAssignMatch}
                disabled={allocation.allOccupied || isDuplicateMatch}
              >
                Assign Match
              </Button>
              <Button type="button" variant="text" onClick={handleReset}>
                <RotateCcw size={15} />
                Reset
              </Button>
            </div>
          </form>

          <ResultPanel
            label="Allocation Status"
            value={
              allocation.allOccupied
                ? 'Waiting'
                : `Ground ${allocation.allocatedGround}`
            }
            support={
              allocation.allOccupied
                ? 'All four grounds are currently occupied or reserved.'
                : isDuplicateMatch
                  ? `Match ${matchNumber} is already assigned.`
                  : `Preferred: Ground ${allocation.preferredGround} · Allocated: Ground ${allocation.allocatedGround}`
            }
            note="We use modulo arithmetic to distribute matches among grounds. If the preferred ground is occupied, we move to the next available one."
          />

          <MathExplanation
            concept="Modulo Indexing"
            formula="Preferred = ((Match - 1) mod Total Grounds) + 1"
            substituted={`((${matchNumber} - 1) mod ${state.grounds.length}) + 1`}
            steps={allocation.steps}
            result={
              allocation.allocatedGround !== null
                ? `Ground ${allocation.allocatedGround}`
                : 'No ground available (Waiting)'
            }
            practicalExplanation="Modulo arithmetic cycles through Grounds 1 to 4 evenly, while sequential fallback ensures no two matches share an occupied ground."
          />
        </div>
      </div>
    </div>
  );
};

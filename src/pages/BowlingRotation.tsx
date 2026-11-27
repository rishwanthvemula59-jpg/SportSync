import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { calculateBowler, validatePositiveInteger } from '../utils/mathematics';
import { PageHeader } from '../components/layout/PageHeader';
import { NumberInput } from '../components/ui/NumberInput';
import { Button } from '../components/ui/Button';
import { ResultPanel } from '../components/ui/ResultPanel';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CricketField } from '../components/cricket/CricketField';
import { MathExplanation } from '../components/mathematics/MathExplanation';
import { ExpandableExplanation } from '../components/ui/ExpandableExplanation';
import { SelectField } from '../components/ui/SelectField';

export const BowlingRotation: React.FC = () => {
  const [bowlersInput, setBowlersInput] = useState('5');
  const [overInput, setOverInput] = useState('13');
  const [totalBowlers, setTotalBowlers] = useState(5);
  const [currentOver, setCurrentOver] = useState(13);
  const [bowlersError, setBowlersError] = useState<string | null>(null);
  const [overError, setOverError] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const [inningsOvers, setInningsOvers] = useState(20);

  const calc = calculateBowler(currentOver, totalBowlers);

  useEffect(() => {
    if (!autoRotate) return undefined;
    const timer = window.setInterval(() => {
      setCurrentOver((prev) => {
        const next = prev >= 20 ? 1 : prev + 1;
        setOverInput(String(next));
        setOverError(null);
        return next;
      });
    }, 1100);
    return () => window.clearInterval(timer);
  }, [autoRotate]);

  const handleBowlersChange = (next: string) => {
    setBowlersInput(next);
    const val = Number(next);
    const err = validatePositiveInteger(val, 'Number of bowlers', 1, 11);
    setBowlersError(err);
    if (!err) {
      setTotalBowlers(val);
    }
  };

  const handleOverChange = (next: string) => {
    setOverInput(next);
    const val = Number(next);
    const err = validatePositiveInteger(val, 'Current over', 1, 20);
    setOverError(err);
    if (!err) {
      setCurrentOver(val);
    }
  };

  const handlePreviousOver = () => {
    setAutoRotate(false);
    const prevOver = Math.max(1, currentOver - 1);
    setCurrentOver(prevOver);
    setOverInput(String(prevOver));
    setOverError(null);
  };

  const handleNextOver = () => {
    setAutoRotate(false);
    const nextOver = Math.min(20, currentOver + 1);
    setCurrentOver(nextOver);
    setOverInput(String(nextOver));
    setOverError(null);
  };

  const handleReset = () => {
    setAutoRotate(false);
    setTotalBowlers(5);
    setCurrentOver(13);
    setBowlersInput('5');
    setOverInput('13');
    setBowlersError(null);
    setOverError(null);
  };

  const sequenceNodes = Array.from({ length: totalBowlers }, (_, idx) => idx + 1);
  const upcomingOvers = Array.from({ length: 6 }, (_, idx) => {
    const over = currentOver + idx;
    return {
      over,
      bowler: calculateBowler(over, totalBowlers).bowlerNumber,
    };
  }).filter((item) => item.over <= 20);

  const baseOversPerBowler = Math.floor(inningsOvers / totalBowlers);
  const extraOversCount = inningsOvers % totalBowlers;

  const handleJumpToOver = (over: number) => {
    setAutoRotate(false);
    setCurrentOver(over);
    setOverInput(String(over));
    setOverError(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Module 03 · Modular Arithmetic"
        title="Every bowler gets a turn."
        description="Use modular arithmetic to determine the next bowler in a repeating sequence."
      />

      <div className="workspace-grid">
        {/* Field Visualization */}
        <div className="workspace-panel">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '16px',
            }}
          >
            <div>
              <h2 style={{ fontSize: '22px', fontWeight: 600 }}>Field Rotation</h2>
              <span className="field-hint">
                Over {currentOver} · Bowler {calc.bowlerNumber} at the bowling crease
              </span>
            </div>

            <Button
              variant="secondary"
              onClick={() => setAutoRotate((prev) => !prev)}
            >
              {autoRotate ? <Pause size={15} /> : <Play size={15} />}
              {autoRotate ? 'Stop Auto Rotate' : 'Auto Rotate'}
            </Button>
          </div>

          <CricketField
            mode="bowling"
            totalBowlers={totalBowlers}
            activeBowler={calc.bowlerNumber}
          />

          <div
            style={{
              marginTop: '16px',
              paddingTop: '16px',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <div className="field-label" style={{ marginBottom: '8px' }}>
                Repeating Sequence
              </div>
              <div className="sequence-strip" aria-label="Bowling rotation sequence">
                {sequenceNodes.map((num) => (
                  <React.Fragment key={num}>
                    <span
                      className={`sequence-node${
                        num === calc.bowlerNumber ? ' active' : ''
                      }`}
                    >
                      {num}
                    </span>
                    <span className="field-hint" aria-hidden="true">
                      →
                    </span>
                  </React.Fragment>
                ))}
                <span className="sequence-node">1</span>
              </div>
            </div>

            <div style={{ width: '100%', marginTop: '8px' }}>
              <div className="field-label" style={{ marginBottom: '8px' }}>
                Upcoming Overs (Click to jump)
              </div>
              <div className="sequence-strip" aria-label="Upcoming overs schedule">
                {upcomingOvers.map((item) => {
                  const isCurrent = item.over === currentOver;
                  return (
                    <button
                      key={item.over}
                      type="button"
                      onClick={() => handleJumpToOver(item.over)}
                      className={`btn ${isCurrent ? 'btn-primary' : 'btn-secondary'}`}
                      style={{
                        height: '34px',
                        padding: '0 12px',
                        fontSize: '13px',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      Ov {item.over}: B{item.bowler}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="field-hint" style={{ marginTop: '14px' }}>
            Note: This is a simplified mathematical bowling rotation to demonstrate modular
            arithmetic, not a full implementation of professional cricket bowling spell rules.
          </p>
        </div>

        {/* Controls & Math */}
        <div className="workspace-sidebar">
          <div className="workspace-panel">
            <SectionHeading title="Rotation Controls" />
            <div className="inputs-grid-2">
              <NumberInput
                id="bowlers-count"
                label="Number of bowlers"
                value={bowlersInput}
                onChange={handleBowlersChange}
                min={1}
                max={11}
                error={bowlersError}
              />
              <NumberInput
                id="current-over"
                label="Current over (1–20)"
                value={overInput}
                onChange={handleOverChange}
                min={1}
                max={20}
                error={overError}
              />
            </div>

            <div className="btn-row" style={{ marginTop: '20px' }}>
              <Button
                variant="secondary"
                onClick={handlePreviousOver}
                disabled={currentOver <= 1}
              >
                <ChevronLeft size={16} />
                Previous Over
              </Button>
              <Button
                variant="primary"
                onClick={handleNextOver}
                disabled={currentOver >= 20}
              >
                Next Over
                <ChevronRight size={16} />
              </Button>
              <Button variant="text" onClick={handleReset}>
                <RotateCcw size={15} />
                Reset
              </Button>
            </div>
          </div>

          <ResultPanel
            label="Active Bowler"
            value={`Bowler ${calc.bowlerNumber}`}
            support={`Selected for Over ${currentOver}.`}
            note="We use the remainder to determine whose turn it is to bowl when the sequence repeats."
          />

          <MathExplanation
            concept="Modular Arithmetic"
            formula="Bowler = ((Over - 1) mod Bowlers) + 1"
            substituted={`((${currentOver} - 1) mod ${totalBowlers}) + 1`}
            steps={calc.steps}
            result={`Bowler ${calc.bowlerNumber}`}
            practicalExplanation="Subtracting 1 converts the 1-based over number into a 0-based index before taking the remainder, then adding 1 maps it back to a bowler number."
          />

          <ExpandableExplanation title="Innings Quota Breakdown (Quotient & Remainder)">
            <div style={{ marginBottom: '12px' }}>
              <SelectField
                id="innings-overs-select"
                label="Innings Format"
                value={inningsOvers}
                options={[
                  { value: 10, label: '10 Overs (T10)' },
                  { value: 20, label: '20 Overs (T20)' },
                ]}
                onChange={(val) => setInningsOvers(Number(val))}
              />
            </div>

            <div className="math-formula-block" style={{ marginBottom: '10px' }}>
              <div className="math-formula-label">Division Algorithm</div>
              <div className="math-formula-expr">
                {inningsOvers} = ({baseOversPerBowler} × {totalBowlers}) + {extraOversCount}
              </div>
            </div>

            <p>
              In a {inningsOvers}-over innings with {totalBowlers}{' '}
              {totalBowlers === 1 ? 'bowler' : 'bowlers'}, every bowler bowls at least{' '}
              <strong>
                {baseOversPerBowler} {baseOversPerBowler === 1 ? 'over' : 'overs'}
              </strong>
              {extraOversCount === 0
                ? ' with no remainder.'
                : `, and the first ${extraOversCount} ${
                    extraOversCount === 1 ? 'bowler bowls' : 'bowlers bowl'
                  } 1 extra over (${baseOversPerBowler + 1} overs total).`}
            </p>
          </ExpandableExplanation>
        </div>
      </div>
    </div>
  );
};

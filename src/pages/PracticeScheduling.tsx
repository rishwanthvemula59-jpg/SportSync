import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useTournament } from '../context/TournamentContext';
import {
  calculateCommonPracticeDay,
  validatePositiveInteger,
} from '../utils/mathematics';
import { PageHeader } from '../components/layout/PageHeader';
import { NumberInput } from '../components/ui/NumberInput';
import { Button } from '../components/ui/Button';
import { ResultPanel } from '../components/ui/ResultPanel';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ScheduleTimeline } from '../components/cricket/ScheduleTimeline';
import { MathExplanation } from '../components/mathematics/MathExplanation';
import { ExpandableExplanation } from '../components/ui/ExpandableExplanation';

export const PracticeScheduling: React.FC = () => {
  const { state, setPracticeIntervals, resetPracticeIntervals } = useTournament();

  const teamAName = state.teams[0]?.name ?? 'Team A';
  const teamBName = state.teams[1]?.name ?? 'Team B';
  const teamCName = state.teams[2]?.name ?? 'Team C';

  const [inputA, setInputA] = useState(String(state.practiceIntervals.teamA));
  const [inputB, setInputB] = useState(String(state.practiceIntervals.teamB));
  const [inputC, setInputC] = useState(String(state.practiceIntervals.teamC));

  const [errorA, setErrorA] = useState<string | null>(null);
  const [errorB, setErrorB] = useState<string | null>(null);
  const [errorC, setErrorC] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentDay, setCurrentDay] = useState<number | null>(null);

  const { teamA, teamB, teamC } = state.practiceIntervals;
  const calc = calculateCommonPracticeDay([teamA, teamB, teamC]);

  useEffect(() => {
    if (!isPlaying) return undefined;

    const timer = window.setInterval(() => {
      setCurrentDay((prev) => {
        const next = prev === null ? 0 : prev + 1;
        if (next >= calc.commonDay) {
          setIsPlaying(false);
          return calc.commonDay;
        }
        return next;
      });
    }, 180);

    return () => window.clearInterval(timer);
  }, [isPlaying, calc.commonDay]);

  const handleFindCommonDay = (e: React.FormEvent) => {
    e.preventDefault();
    const a = Number(inputA);
    const b = Number(inputB);
    const c = Number(inputC);

    const errA = validatePositiveInteger(a, teamAName, 1, 60);
    const errB = validatePositiveInteger(b, teamBName, 1, 60);
    const errC = validatePositiveInteger(c, teamCName, 1, 60);

    setErrorA(errA);
    setErrorB(errB);
    setErrorC(errC);

    if (errA || errB || errC) return;

    setIsPlaying(false);
    setCurrentDay(null);
    setPracticeIntervals({ teamA: a, teamB: b, teamC: c });
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentDay(null);
    resetPracticeIntervals();
    setInputA('4');
    setInputB('6');
    setInputC('8');
    setErrorA(null);
    setErrorB(null);
    setErrorC(null);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (currentDay === null || currentDay >= calc.commonDay) {
      setCurrentDay(0);
    }
    setIsPlaying(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Module 02 · Least Common Multiple"
        title="Find the perfect practice day."
        description="Synchronize repeating practice schedules using the Least Common Multiple."
      />

      <div className="workspace-grid">
        {/* Visualization */}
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
              <h2 style={{ fontSize: '22px', fontWeight: 600 }}>Practice Timeline</h2>
              <span className="field-hint">
                All teams begin on Day 0 ·{' '}
                {currentDay !== null
                  ? `Inspecting Day ${currentDay}`
                  : `Common day: Day ${calc.commonDay}`}
              </span>
            </div>

            <Button variant="secondary" onClick={handleTogglePlay}>
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              {isPlaying ? 'Pause' : 'Play Timeline'}
            </Button>
          </div>

          <ScheduleTimeline
            rows={[
              { label: teamAName, interval: teamA },
              { label: teamBName, interval: teamB },
              { label: teamCName, interval: teamC },
            ]}
            commonDay={calc.commonDay}
            currentDay={currentDay}
          />
        </div>

        {/* Controls & Results */}
        <div className="workspace-sidebar">
          <form className="workspace-panel" onSubmit={handleFindCommonDay} noValidate>
            <SectionHeading title="Practice Intervals (Days)" />
            <div className="inputs-grid-3">
              <NumberInput
                id="interval-a"
                label={teamAName}
                value={inputA}
                onChange={setInputA}
                min={1}
                max={60}
                error={errorA}
              />
              <NumberInput
                id="interval-b"
                label={teamBName}
                value={inputB}
                onChange={setInputB}
                min={1}
                max={60}
                error={errorB}
              />
              <NumberInput
                id="interval-c"
                label={teamCName}
                value={inputC}
                onChange={setInputC}
                min={1}
                max={60}
                error={errorC}
              />
            </div>

            <div className="btn-row" style={{ marginTop: '20px' }}>
              <Button type="submit" variant="primary">
                Find Common Day
              </Button>
              <Button type="button" variant="secondary" onClick={handleReset}>
                <RotateCcw size={15} />
                Reset
              </Button>
            </div>
          </form>

          <ResultPanel
            label="Next Common Practice"
            value={`Day ${calc.commonDay}`}
            support="All three teams practise together again."
            note="We use LCM to find the first day on which all three teams will have practice together again."
          />

          <MathExplanation
            concept="Least Common Multiple"
            formula="LCM(a, b, c) = LCM(LCM(a, b), c)"
            substituted={`LCM(${teamA}, ${teamB}, ${teamC})`}
            steps={calc.steps}
            result={`Day ${calc.commonDay}`}
            practicalExplanation="Because each team repeats its practice cycle from Day 0, they align on the smallest positive multiple of all three intervals."
          />

          <ExpandableExplanation title="Relationship Between GCD and LCM">
            <p style={{ marginBottom: '8px' }}>
              For any two positive integers <strong>a</strong> and <strong>b</strong>, their
              greatest common divisor and least common multiple satisfy:
            </p>
            <div className="math-formula-block" style={{ marginBottom: '10px' }}>
              <div className="math-formula-expr">GCD(a, b) × LCM(a, b) = a × b</div>
            </div>
            <p>{calc.pairwiseNote}</p>
            <p style={{ marginTop: '8px' }}>
              Note: This product identity applies directly to two positive integers. For three
              or more intervals, we compute LCM pairwise: LCM(LCM(a, b), c).
            </p>
          </ExpandableExplanation>
        </div>
      </div>
    </div>
  );
};

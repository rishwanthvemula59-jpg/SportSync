import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useTournament } from '../context/TournamentContext';
import { calculateTeams, validatePositiveInteger } from '../utils/mathematics';
import { PageHeader } from '../components/layout/PageHeader';
import { NumberInput } from '../components/ui/NumberInput';
import { Button } from '../components/ui/Button';
import { ResultPanel } from '../components/ui/ResultPanel';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TeamCard } from '../components/cricket/TeamCard';
import { MathExplanation } from '../components/mathematics/MathExplanation';
import { ExpandableExplanation } from '../components/ui/ExpandableExplanation';

export const TeamFormation: React.FC = () => {
  const { state, setTeamsFromCounts, resetTeams } = useTournament();

  const [battersInput, setBattersInput] = useState(String(state.batters));
  const [bowlersInput, setBowlersInput] = useState(String(state.bowlers));
  const [battersError, setBattersError] = useState<string | null>(null);
  const [bowlersError, setBowlersError] = useState<string | null>(null);
  const [animationKey, setAnimationKey] = useState(0);

  const calc = calculateTeams(state.batters, state.bowlers);

  const battersNum = Number(battersInput);
  const bowlersNum = Number(bowlersInput);
  const inputsValid =
    !validatePositiveInteger(battersNum, 'Number of batters', 1, 500) &&
    !validatePositiveInteger(bowlersNum, 'Number of bowlers', 1, 500);

  const previewCalc = inputsValid ? calculateTeams(battersNum, bowlersNum) : null;

  const handleAdjustToEleven = () => {
    if (!inputsValid) return;
    const total = battersNum + bowlersNum;
    const targetTeams = Math.max(1, Math.round(total / 11));
    // Pick batters-per-team (1..10) closest to the user's current ratio
    const ratio = battersNum / total;
    const battersPerTeam = Math.min(10, Math.max(1, Math.round(ratio * 11)));
    const bowlersPerTeam = 11 - battersPerTeam;
    const nextBatters = targetTeams * battersPerTeam;
    const nextBowlers = targetTeams * bowlersPerTeam;

    setBattersInput(String(nextBatters));
    setBowlersInput(String(nextBowlers));
    setBattersError(null);
    setBowlersError(null);
    setTeamsFromCounts(nextBatters, nextBowlers);
    setAnimationKey((prev) => prev + 1);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const bVal = Number(battersInput);
    const wVal = Number(bowlersInput);

    const errB = validatePositiveInteger(bVal, 'Number of batters', 1, 500);
    const errW = validatePositiveInteger(wVal, 'Number of bowlers', 1, 500);

    setBattersError(errB);
    setBowlersError(errW);

    if (errB || errW) return;

    setTeamsFromCounts(bVal, wVal);
    setAnimationKey((prev) => prev + 1);
  };

  const handleReset = () => {
    resetTeams();
    setBattersInput('48');
    setBowlersInput('40');
    setBattersError(null);
    setBowlersError(null);
    setAnimationKey((prev) => prev + 1);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Module 01 · Greatest Common Divisor"
        title="Build balanced teams."
        description="Divide available players into teams with an identical player composition."
      />

      <div className="workspace-grid">
        {/* Visualization */}
        <div className="workspace-panel">
          <SectionHeading
            title="Generated Squads"
            subtitle={`${state.teams.length} teams · ${calc.totalPerTeam} players each`}
          />

          <div key={animationKey} className="teams-grid">
            {state.teams.map((team, idx) => (
              <TeamCard
                key={team.id}
                team={team}
                index={idx}
                animate={animationKey > 0}
              />
            ))}
          </div>

          <p className="field-hint" style={{ marginTop: '16px' }}>
            Note: The default example (48 batters and 40 bowlers) forms 8 full eleven-a-side
            cricket teams with 6 batters and 5 bowlers per team.
          </p>
        </div>

        {/* Controls & Results */}
        <div className="workspace-sidebar">
          <form className="workspace-panel" onSubmit={handleGenerate} noValidate>
            <SectionHeading title="Player Pool" />
            <div className="inputs-grid-2">
              <NumberInput
                id="batters-input"
                label="Number of batters"
                value={battersInput}
                onChange={setBattersInput}
                min={1}
                max={500}
                error={battersError}
              />
              <NumberInput
                id="bowlers-input"
                label="Number of bowlers"
                value={bowlersInput}
                onChange={setBowlersInput}
                min={1}
                max={500}
                error={bowlersError}
              />
            </div>

            <div className="btn-row" style={{ marginTop: '20px' }}>
              <Button type="submit" variant="primary">
                Generate Teams
              </Button>
              <Button type="button" variant="secondary" onClick={handleReset}>
                <RotateCcw size={15} />
                Reset
              </Button>
            </div>

            {previewCalc && previewCalc.totalPerTeam !== 11 && (
              <div
                role="status"
                style={{
                  marginTop: '16px',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-warning-bg)',
                  border: '1px solid #E7D4A3',
                  fontSize: '13px',
                  color: 'var(--color-text-primary)',
                  lineHeight: 1.5,
                }}
              >
                <div style={{ fontWeight: 600, color: 'var(--color-warning)', marginBottom: '4px' }}>
                  Squad size is {previewCalc.totalPerTeam} players (not 11)
                </div>
                <div>
                  GCD({battersNum}, {bowlersNum}) = {previewCalc.teamCount}, which divides{' '}
                  {battersNum + bowlersNum} players into {previewCalc.teamCount}{' '}
                  {previewCalc.teamCount === 1 ? 'team' : 'teams'} of{' '}
                  {previewCalc.totalPerTeam} players. To form 11-player teams, both counts must
                  be multiples of the team count (for 88 players: e.g. 48 batters + 40 bowlers).
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleAdjustToEleven}
                  style={{ marginTop: '10px', height: '32px', fontSize: '13px' }}
                >
                  Adjust to 11-player teams
                </Button>
              </div>
            )}
          </form>

          <ResultPanel
            label="Result"
            value={`${calc.teamCount} balanced ${calc.teamCount === 1 ? 'team' : 'teams'}`}
            support={`${calc.battersPerTeam} ${
              calc.battersPerTeam === 1 ? 'batter' : 'batters'
            } + ${calc.bowlersPerTeam} ${
              calc.bowlersPerTeam === 1 ? 'bowler' : 'bowlers'
            } per team.`}
            note="We use GCD to find the maximum number of teams that can have the same number of batters and bowlers."
          />

          <MathExplanation
            concept="Euclidean Modulo"
            formula="Teams = GCD(Batters, Bowlers)"
            substituted={`GCD(${state.batters}, ${state.bowlers})`}
            steps={[
              ...calc.moduloSteps,
              {
                expression: `Batters per team = ${state.batters} / ${calc.teamCount} = ${calc.battersPerTeam}`,
              },
              {
                expression: `Bowlers per team = ${state.bowlers} / ${calc.teamCount} = ${calc.bowlersPerTeam}`,
              },
            ]}
            result={`${calc.teamCount} teams (${calc.battersPerTeam} batters, ${calc.bowlersPerTeam} bowlers each)`}
            practicalExplanation="Every player is assigned without leaving anyone out, and every team has equal batting and bowling strength."
          />

          <ExpandableExplanation title="Euclidean Subtraction vs. Modulo Algorithm">
            <p style={{ marginBottom: '12px' }}>
              <strong>Euclidean modulo algorithm</strong> repeatedly replaces the larger number
              with the remainder of dividing the two numbers until the remainder reaches 0.
            </p>
            <p style={{ marginBottom: '12px' }}>
              <strong>Euclidean subtraction algorithm</strong> achieves the same GCD by
              repeatedly subtracting the smaller number from the larger number until both values
              are equal:
            </p>
            <ul className="math-steps-list">
              {calc.subtractionSteps.slice(0, 12).map((step, i) => (
                <li key={i} className="math-step-item">
                  <span className="math-step-expr">{step.expression}</span>
                </li>
              ))}
              {calc.subtractionSteps.length > 12 && (
                <li className="math-step-item">
                  <span className="math-step-note">
                    ...and {calc.subtractionSteps.length - 12} more subtraction steps to reach{' '}
                    {calc.teamCount}.
                  </span>
                </li>
              )}
            </ul>
          </ExpandableExplanation>
        </div>
      </div>
    </div>
  );
};

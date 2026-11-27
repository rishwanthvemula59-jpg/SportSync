import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useTournament } from '../context/TournamentContext';
import { CricketField } from '../components/cricket/CricketField';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';

const MODULES = [
  {
    number: '01',
    title: 'Team Formation',
    description:
      'Divide available batters and bowlers into the maximum number of balanced squads with identical composition.',
    concept: 'Greatest Common Divisor',
    to: '/teams',
  },
  {
    number: '02',
    title: 'Practice Scheduling',
    description:
      'Synchronize repeating team training intervals to find the first day all squads practise together.',
    concept: 'Least Common Multiple',
    to: '/schedule',
  },
  {
    number: '03',
    title: 'Bowling Rotation',
    description:
      'Determine which bowler takes the ball for any given over in a repeating bowling sequence.',
    concept: 'Modular Arithmetic',
    to: '/bowling',
  },
  {
    number: '04',
    title: 'Ground Allocation',
    description:
      'Assign matches to tournament grounds using modulo indexing with automatic fallback when grounds are occupied.',
    concept: 'Modulo & Sequential Fallback',
    to: '/grounds',
  },
  {
    number: '05',
    title: 'Team Codes',
    description:
      'Transform team identification numbers into encoded digits and recover them using a multiplicative inverse.',
    concept: 'Modular Inverse & Fermat',
    to: '/team-codes',
  },
];

export const Overview: React.FC = () => {
  const { state, resetTournament } = useTournament();

  const totalPlayers = state.batters + state.bowlers;
  const generatedTeams = state.teams.length;
  const availableGrounds = state.grounds.filter((g) => g.status === 'available').length;
  const allocatedMatches = state.grounds.filter((g) => g.assignedMatch !== null).length;

  const scrollToModules = () => {
    const el = document.getElementById('modules-overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Editorial Hero */}
      <section className="hero-section">
        <div>
          <div className="hero-eyebrow">CRICKET × MATHEMATICS</div>
          <h1 className="hero-title">The mathematics behind the game.</h1>
          <p className="hero-description">
            Organize teams, synchronize practice schedules and manage cricket tournaments
            through the power of mathematics.
          </p>
          <div className="hero-actions">
            <Link to="/teams">
              <Button variant="primary">Explore Tournament</Button>
            </Link>
            <Button variant="text" onClick={scrollToModules}>
              How it works
            </Button>
          </div>
        </div>

        <div className="hero-visual">
          <CricketField mode="hero" />
        </div>
      </section>

      {/* Live Tournament Summary */}
      <section aria-label="Tournament summary" className="summary-strip">
        <div className="summary-item">
          <div className="summary-value">{totalPlayers}</div>
          <div className="summary-label">Total players</div>
        </div>
        <div className="summary-item">
          <div className="summary-value">{generatedTeams}</div>
          <div className="summary-label">Generated teams</div>
        </div>
        <div className="summary-item">
          <div className="summary-value">{availableGrounds}</div>
          <div className="summary-label">Available grounds</div>
        </div>
        <div className="summary-item">
          <div className="summary-value">{allocatedMatches}</div>
          <div className="summary-label">Allocated matches</div>
        </div>
      </section>

      {/* Five Mathematical Modules */}
      <section id="modules-overview" className="modules-section">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <SectionHeading
            title="Tournament Modules"
            subtitle="Five applied demonstrations of modular mathematics"
          />
          <Button variant="text" onClick={resetTournament} style={{ marginBottom: '16px' }}>
            <RotateCcw size={15} />
            Reset Tournament
          </Button>
        </div>

        <div className="modules-list">
          {MODULES.map((mod) => (
            <Link key={mod.number} to={mod.to} className="module-row">
              <span className="module-num">{mod.number}</span>
              <span className="module-title">{mod.title}</span>
              <span className="module-desc">{mod.description}</span>
              <span className="module-concept">{mod.concept}</span>
              <span className="module-action">
                Open <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

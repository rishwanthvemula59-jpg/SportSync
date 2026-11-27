import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  GeneratedTeam,
  GroundState,
  PracticeIntervals,
  TournamentState,
} from '../types/tournament';
import { buildTeamsList, createDefaultGrounds } from '../utils/tournament';

const STORAGE_KEY = 'sportsync_tournament_v2';

interface TournamentContextValue {
  state: TournamentState;
  setTeamsFromCounts: (batters: number, bowlers: number) => void;
  resetTeams: () => void;
  setPracticeIntervals: (intervals: PracticeIntervals) => void;
  resetPracticeIntervals: () => void;
  assignMatchToGround: (groundId: number, matchNumber: number) => void;
  completeMatchOnGround: (groundId: number) => void;
  toggleGroundOccupiedDemo: (groundId: number) => void;
  resetGrounds: () => void;
  resetTournament: () => void;
}

const DEFAULT_BATTERS = 48;
const DEFAULT_BOWLERS = 40;
const DEFAULT_INTERVALS: PracticeIntervals = { teamA: 4, teamB: 6, teamC: 8 };

function createInitialState(): TournamentState {
  return {
    batters: DEFAULT_BATTERS,
    bowlers: DEFAULT_BOWLERS,
    teams: buildTeamsList(DEFAULT_BATTERS, DEFAULT_BOWLERS),
    practiceIntervals: DEFAULT_INTERVALS,
    grounds: createDefaultGrounds(),
    completedMatches: [],
  };
}

function loadStoredState(): TournamentState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<TournamentState>;
    if (
      typeof parsed.batters === 'number' &&
      typeof parsed.bowlers === 'number' &&
      Array.isArray(parsed.teams) &&
      Array.isArray(parsed.grounds) &&
      parsed.practiceIntervals
    ) {
      return {
        batters: parsed.batters,
        bowlers: parsed.bowlers,
        teams: parsed.teams as GeneratedTeam[],
        practiceIntervals: parsed.practiceIntervals,
        grounds: parsed.grounds as GroundState[],
        completedMatches: Array.isArray(parsed.completedMatches)
          ? parsed.completedMatches
          : [],
      };
    }
  } catch {
    // Ignore invalid stored state and fall back to defaults
  }
  return createInitialState();
}

const TournamentContext = createContext<TournamentContextValue | null>(null);

export const TournamentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<TournamentState>(loadStoredState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setTeamsFromCounts = (batters: number, bowlers: number) => {
    const teams = buildTeamsList(batters, bowlers);
    setState((prev) => ({
      ...prev,
      batters,
      bowlers,
      teams,
    }));
  };

  const resetTeams = () => {
    setTeamsFromCounts(DEFAULT_BATTERS, DEFAULT_BOWLERS);
  };

  const setPracticeIntervals = (intervals: PracticeIntervals) => {
    setState((prev) => ({
      ...prev,
      practiceIntervals: intervals,
    }));
  };

  const resetPracticeIntervals = () => {
    setPracticeIntervals(DEFAULT_INTERVALS);
  };

  const assignMatchToGround = (groundId: number, matchNumber: number) => {
    setState((prev) => {
      const alreadyAssigned = prev.grounds.some((g) => g.assignedMatch === matchNumber);
      if (alreadyAssigned) return prev;

      const target = prev.grounds.find((g) => g.id === groundId);
      if (!target || target.status !== 'available') return prev;

      return {
        ...prev,
        grounds: prev.grounds.map((g) =>
          g.id === groundId
            ? { ...g, status: 'reserved', assignedMatch: matchNumber }
            : g
        ),
      };
    });
  };

  const completeMatchOnGround = (groundId: number) => {
    setState((prev) => {
      const target = prev.grounds.find((g) => g.id === groundId);
      if (!target || target.assignedMatch === null) return prev;

      const finishedMatch = target.assignedMatch;
      return {
        ...prev,
        grounds: prev.grounds.map((g) =>
          g.id === groundId
            ? { ...g, status: 'available', assignedMatch: null }
            : g
        ),
        completedMatches: prev.completedMatches.includes(finishedMatch)
          ? prev.completedMatches
          : [...prev.completedMatches, finishedMatch],
      };
    });
  };

  const toggleGroundOccupiedDemo = (groundId: number) => {
    setState((prev) => ({
      ...prev,
      grounds: prev.grounds.map((g) => {
        if (g.id !== groundId) return g;
        // Do not allow demonstration occupancy controls to overwrite a real match assignment
        if (g.status === 'reserved' && g.assignedMatch !== null) {
          return g;
        }
        return {
          ...g,
          status: g.status === 'occupied' ? 'available' : 'occupied',
        };
      }),
    }));
  };

  const resetGrounds = () => {
    setState((prev) => ({
      ...prev,
      grounds: createDefaultGrounds(),
      completedMatches: [],
    }));
  };

  const resetTournament = () => {
    const fresh = createInitialState();
    setState(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <TournamentContext.Provider
      value={{
        state,
        setTeamsFromCounts,
        resetTeams,
        setPracticeIntervals,
        resetPracticeIntervals,
        assignMatchToGround,
        completeMatchOnGround,
        toggleGroundOccupiedDemo,
        resetGrounds,
        resetTournament,
      }}
    >
      {children}
    </TournamentContext.Provider>
  );
};

export function useTournament(): TournamentContextValue {
  const ctx = useContext(TournamentContext);
  if (!ctx) {
    throw new Error('useTournament must be used within TournamentProvider');
  }
  return ctx;
}

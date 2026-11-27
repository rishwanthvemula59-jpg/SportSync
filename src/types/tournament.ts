export type GroundStatus = 'available' | 'reserved' | 'occupied';

export interface GeneratedTeam {
  id: number;
  name: string;
  batters: number;
  bowlers: number;
  totalPlayers: number;
  jerseyColor: string;
  jerseyAccent: string;
}

export interface GroundState {
  id: number;
  name: string;
  status: GroundStatus;
  assignedMatch: number | null;
}

export interface PracticeIntervals {
  teamA: number;
  teamB: number;
  teamC: number;
}

export interface TournamentState {
  batters: number;
  bowlers: number;
  teams: GeneratedTeam[];
  practiceIntervals: PracticeIntervals;
  grounds: GroundState[];
  completedMatches: number[];
}

export interface MathStep {
  expression: string;
  explanation?: string;
}

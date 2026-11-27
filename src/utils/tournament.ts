import type { GeneratedTeam, GroundState } from '../types/tournament';
import { calculateTeams } from './mathematics';

const TEAM_PALETTE: ReadonlyArray<{ fill: string; accent: string }> = [
  { fill: '#176B43', accent: '#102D24' }, // Forest Green
  { fill: '#2B5B84', accent: '#1B3B57' }, // Slate Navy
  { fill: '#9A5B25', accent: '#6B3D16' }, // Terracotta Amber
  { fill: '#4E5D52', accent: '#2D3830' }, // Sage Charcoal
  { fill: '#7A3E48', accent: '#52262E' }, // Muted Maroon
  { fill: '#3A6B7C', accent: '#224450' }, // Deep Teal
  { fill: '#6B623B', accent: '#474126' }, // Olive Bronze
  { fill: '#3B4D6B', accent: '#243045' }, // Steel Indigo
];

export function buildTeamsList(batters: number, bowlers: number): GeneratedTeam[] {
  const calc = calculateTeams(batters, bowlers);
  const teams: GeneratedTeam[] = [];

  for (let i = 0; i < calc.teamCount; i += 1) {
    const palette = TEAM_PALETTE[i % TEAM_PALETTE.length];
    const letter = i < 26 ? String.fromCharCode(65 + i) : `${i + 1}`;
    teams.push({
      id: i + 1,
      name: `Team ${letter}`,
      batters: calc.battersPerTeam,
      bowlers: calc.bowlersPerTeam,
      totalPlayers: calc.totalPerTeam,
      jerseyColor: palette.fill,
      jerseyAccent: palette.accent,
    });
  }

  return teams;
}

export function createDefaultGrounds(): GroundState[] {
  return [
    { id: 1, name: 'Ground 1', status: 'available', assignedMatch: null },
    { id: 2, name: 'Ground 2', status: 'available', assignedMatch: null },
    { id: 3, name: 'Ground 3', status: 'available', assignedMatch: null },
    { id: 4, name: 'Ground 4', status: 'available', assignedMatch: null },
  ];
}

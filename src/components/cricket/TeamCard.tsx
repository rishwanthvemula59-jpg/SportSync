import React from 'react';
import type { GeneratedTeam } from '../../types/tournament';
import { CricketJersey } from './CricketJersey';
import { PlayerMarker } from './PlayerMarker';

interface TeamCardProps {
  team: GeneratedTeam;
  index: number;
  animate?: boolean;
}

export const TeamCard: React.FC<TeamCardProps> = ({ team, index, animate = false }) => {
  const shortCode = team.name.replace('Team ', '');
  const maxMarkers = 16;
  const totalShown = Math.min(team.totalPlayers, maxMarkers);
  const battersShown = Math.min(team.batters, totalShown);
  const bowlersShown = Math.max(0, Math.min(team.bowlers, totalShown - battersShown));
  const hiddenCount = team.totalPlayers - (battersShown + bowlersShown);

  return (
    <article
      className={`team-card${animate ? ' animating' : ''}`}
      style={animate ? { animationDelay: `${Math.min(index * 45, 360)}ms` } : undefined}
    >
      <CricketJersey
        color={team.jerseyColor}
        accent={team.jerseyAccent}
        label={shortCode}
      />

      <div>
        <div className="team-card-name">{team.name}</div>
        <div className="team-card-stats">
          {team.batters} batters · {team.bowlers} bowlers
        </div>
        <div className="team-card-stats">{team.totalPlayers} total players</div>
      </div>

      <div className="team-markers-row" aria-label={`${team.name} player markers`}>
        {Array.from({ length: battersShown }, (_, i) => (
          <PlayerMarker key={`bat-${i}`} role="batter" />
        ))}
        {Array.from({ length: bowlersShown }, (_, i) => (
          <PlayerMarker key={`bowl-${i}`} role="bowler" />
        ))}
        {hiddenCount > 0 && (
          <span className="field-hint" style={{ alignSelf: 'center' }}>
            +{hiddenCount}
          </span>
        )}
      </div>
    </article>
  );
};

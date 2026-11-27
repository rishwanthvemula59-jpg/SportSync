import React from 'react';
import type { GroundState } from '../../types/tournament';
import { CricketField } from './CricketField';
import { StatusLabel } from '../ui/StatusLabel';
import { Button } from '../ui/Button';

interface GroundCardProps {
  ground: GroundState;
  isPreferred: boolean;
  isSelected: boolean;
  onToggleDemoOccupied: (groundId: number) => void;
  onCompleteMatch: (groundId: number) => void;
}

const STATUS_TEXT: Record<GroundState['status'], string> = {
  available: 'Available',
  reserved: 'Reserved',
  occupied: 'Occupied',
};

export const GroundCard: React.FC<GroundCardProps> = ({
  ground,
  isPreferred,
  isSelected,
  onToggleDemoOccupied,
  onCompleteMatch,
}) => {
  return (
    <article
      className={`ground-card${isSelected ? ' selected' : ''}${
        ground.status === 'occupied' ? ' occupied' : ''
      }`}
    >
      <div className="ground-card-header">
        <div>
          <div className="ground-card-title">
            {ground.name}
            {isPreferred && (
              <span
                style={{
                  marginLeft: '8px',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: 'var(--color-green)',
                }}
              >
                Preferred
              </span>
            )}
          </div>
        </div>
        <StatusLabel tone={ground.status} label={STATUS_TEXT[ground.status]} />
      </div>

      <CricketField
        mode="mini"
        status={ground.status}
        assignedMatch={ground.assignedMatch}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span className="field-hint">
          {ground.assignedMatch !== null
            ? `Match ${ground.assignedMatch} assigned`
            : ground.status === 'occupied'
              ? 'Marked occupied for demo'
              : 'Ready for match'}
        </span>

        {ground.assignedMatch !== null ? (
          <Button
            variant="secondary"
            onClick={() => onCompleteMatch(ground.id)}
            style={{ height: '32px', fontSize: '13px', padding: '0 12px' }}
          >
            Complete Match
          </Button>
        ) : (
          <Button
            variant="text"
            onClick={() => onToggleDemoOccupied(ground.id)}
            style={{ height: '32px', fontSize: '13px', padding: '0 10px' }}
          >
            {ground.status === 'occupied' ? 'Mark Available' : 'Mark Occupied'}
          </Button>
        )}
      </div>
    </article>
  );
};

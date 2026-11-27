import React from 'react';

interface PlayerMarkerProps {
  role: 'batter' | 'bowler';
}

export const PlayerMarker: React.FC<PlayerMarkerProps> = ({ role }) => {
  const isBatter = role === 'batter';
  return (
    <span
      title={isBatter ? 'Batter' : 'Bowler'}
      aria-label={isBatter ? 'Batter' : 'Bowler'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '20px',
        height: '20px',
        borderRadius: '4px',
        fontSize: '10px',
        fontWeight: 700,
        backgroundColor: isBatter ? '#EAF1EB' : '#F2F4F2',
        color: isBatter ? '#176B43' : '#102D24',
        border: `1px solid ${isBatter ? '#C4DEC9' : '#DCE3DD'}`,
      }}
    >
      {isBatter ? 'Bt' : 'Bw'}
    </span>
  );
};

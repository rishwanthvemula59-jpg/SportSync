import React from 'react';
import type { GroundStatus } from '../../types/tournament';

interface HeroFieldProps {
  mode: 'hero';
}

interface BowlingFieldProps {
  mode: 'bowling';
  totalBowlers: number;
  activeBowler: number;
}

interface MiniFieldProps {
  mode: 'mini';
  status: GroundStatus;
  assignedMatch: number | null;
}

type CricketFieldProps = HeroFieldProps | BowlingFieldProps | MiniFieldProps;

export const CricketField: React.FC<CricketFieldProps> = (props) => {
  if (props.mode === 'mini') {
    const isOccupied = props.status === 'occupied';
    const isReserved = props.status === 'reserved';
    const turfColor = isOccupied ? '#CBD4CD' : '#2E6F4E';
    const outerTurf = isOccupied ? '#D9E0DA' : '#3A7D5B';
    const pitchColor = isOccupied ? '#DCD8CE' : '#D9CCA8';

    return (
      <svg
        viewBox="0 0 260 170"
        width="100%"
        role="img"
        aria-label={`Miniature cricket ground, status ${props.status}${
          props.assignedMatch ? `, Match ${props.assignedMatch}` : ''
        }`}
        style={{ display: 'block', borderRadius: '8px' }}
      >
        <rect x="0" y="0" width="260" height="170" rx="8" fill="#F2F5F2" />
        {/* Outer oval */}
        <ellipse
          cx="130"
          cy="85"
          rx="114"
          ry="70"
          fill={outerTurf}
          stroke={isReserved ? '#102D24' : '#DCE3DD'}
          strokeWidth={isReserved ? '2' : '1.5'}
        />
        {/* Inner boundary */}
        <ellipse
          cx="130"
          cy="85"
          rx="102"
          ry="61"
          fill={turfColor}
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        {/* 30-yard circle */}
        <ellipse
          cx="130"
          cy="85"
          rx="54"
          ry="34"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        {/* Central pitch */}
        <rect x="121" y="57" width="18" height="56" rx="2" fill={pitchColor} />
        <line x1="122" y1="65" x2="138" y2="65" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="122" y1="105" x2="138" y2="105" stroke="#FFFFFF" strokeWidth="1" />

        {isReserved && props.assignedMatch !== null && (
          <g>
            <rect
              x="92"
              y="71"
              width="76"
              height="28"
              rx="6"
              fill="#102D24"
              fillOpacity="0.92"
            />
            <text
              x="130"
              y="89"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              Match {props.assignedMatch}
            </text>
          </g>
        )}
      </svg>
    );
  }

  if (props.mode === 'hero') {
    const fielders: Array<[number, number]> = [
      [150, 95],
      [350, 95],
      [110, 175],
      [390, 175],
      [165, 255],
      [335, 255],
      [250, 62],
      [250, 290],
      [205, 130],
    ];

    return (
      <svg
        viewBox="0 0 500 350"
        width="100%"
        role="img"
        aria-label="Top-down cricket stadium showing oval boundary, mowing stripes, pitch, creases, and fielding positions"
        style={{ display: 'block', maxWidth: '540px' }}
      >
        <defs>
          <clipPath id="hero-oval-clip">
            <ellipse cx="250" cy="175" rx="216" ry="144" />
          </clipPath>
        </defs>

        {/* Stadium Apron */}
        <ellipse
          cx="250"
          cy="175"
          rx="236"
          ry="162"
          fill="#E8EEE9"
          stroke="#DCE3DD"
          strokeWidth="1.5"
        />

        {/* Outfield base */}
        <ellipse cx="250" cy="175" rx="216" ry="144" fill="#2A6B4B" />

        {/* Subtle grass mowing stripes */}
        <g clipPath="url(#hero-oval-clip)" opacity="0.16">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <rect
              key={i}
              x={34 + i * 48}
              y="25"
              width="24"
              height="300"
              fill="#102D24"
            />
          ))}
        </g>

        {/* Boundary rope */}
        <ellipse
          cx="250"
          cy="175"
          rx="202"
          ry="132"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeOpacity="0.85"
          strokeDasharray="6 4"
        />

        {/* 30-yard fielding circle */}
        <ellipse
          cx="250"
          cy="175"
          rx="116"
          ry="78"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />

        {/* Pitch */}
        <rect x="234" y="118" width="32" height="114" rx="3" fill="#DDD0AE" />
        {/* Crease markings */}
        <line x1="234" y1="132" x2="266" y2="132" stroke="#FFFFFF" strokeWidth="1.4" />
        <line x1="234" y1="218" x2="266" y2="218" stroke="#FFFFFF" strokeWidth="1.4" />
        <line x1="238" y1="126" x2="262" y2="126" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="238" y1="224" x2="262" y2="224" stroke="#FFFFFF" strokeWidth="1" />

        {/* Wickets */}
        <g fill="#102D24">
          <circle cx="246" cy="126" r="1.6" />
          <circle cx="250" cy="126" r="1.6" />
          <circle cx="254" cy="126" r="1.6" />
          <circle cx="246" cy="224" r="1.6" />
          <circle cx="250" cy="224" r="1.6" />
          <circle cx="254" cy="224" r="1.6" />
        </g>

        {/* Batters */}
        <circle cx="250" cy="138" r="5" fill="#FFFFFF" stroke="#102D24" strokeWidth="1.5" />
        <circle cx="242" cy="214" r="5" fill="#FFFFFF" stroke="#102D24" strokeWidth="1.5" />

        {/* Bowler */}
        <circle cx="250" cy="238" r="5.5" fill="#102D24" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Fielders */}
        {fielders.map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="4.5"
            fill="#EAF1EB"
            stroke="#102D24"
            strokeWidth="1.2"
          />
        ))}
      </svg>
    );
  }

  // Bowling Rotation Field
  const { totalBowlers, activeBowler } = props;
  const bowlers = Array.from({ length: totalBowlers }, (_, idx) => idx + 1);

  return (
    <svg
      viewBox="0 0 560 380"
      width="100%"
      role="img"
      aria-label={`Cricket field showing ${totalBowlers} bowlers, with Bowler ${activeBowler} at the active bowling crease`}
      style={{ display: 'block' }}
    >
      <defs>
        <clipPath id="bowling-oval-clip">
          <ellipse cx="280" cy="190" rx="242" ry="158" />
        </clipPath>
      </defs>

      {/* Apron */}
      <ellipse
        cx="280"
        cy="190"
        rx="262"
        ry="174"
        fill="#EDF2EE"
        stroke="#DCE3DD"
        strokeWidth="1.5"
      />

      {/* Outfield */}
      <ellipse cx="280" cy="190" rx="242" ry="158" fill="#2A6B4B" />

      {/* Mowing stripes */}
      <g clipPath="url(#bowling-oval-clip)" opacity="0.14">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <rect key={i} x={38 + i * 48} y="20" width="24" height="340" fill="#102D24" />
        ))}
      </g>

      {/* Boundary */}
      <ellipse
        cx="280"
        cy="190"
        rx="226"
        ry="144"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeOpacity="0.85"
        strokeDasharray="6 4"
      />

      {/* 30-yard circle */}
      <ellipse
        cx="280"
        cy="190"
        rx="124"
        ry="84"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeOpacity="0.4"
      />

      {/* Pitch */}
      <rect x="262" y="122" width="36" height="136" rx="3" fill="#DDD0AE" />
      <line x1="262" y1="138" x2="298" y2="138" stroke="#FFFFFF" strokeWidth="1.4" />
      <line x1="262" y1="242" x2="298" y2="242" stroke="#FFFFFF" strokeWidth="1.4" />
      <line x1="267" y1="131" x2="293" y2="131" stroke="#FFFFFF" strokeWidth="1" />
      <line x1="267" y1="249" x2="293" y2="249" stroke="#FFFFFF" strokeWidth="1" />

      {/* Stumps */}
      <g fill="#102D24">
        <circle cx="276" cy="131" r="1.8" />
        <circle cx="280" cy="131" r="1.8" />
        <circle cx="284" cy="131" r="1.8" />
        <circle cx="276" cy="249" r="1.8" />
        <circle cx="280" cy="249" r="1.8" />
        <circle cx="284" cy="249" r="1.8" />
      </g>

      {/* Batter */}
      <g>
        <circle cx="280" cy="146" r="11" fill="#FFFFFF" stroke="#102D24" strokeWidth="2" />
        <text
          x="280"
          y="150"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#102D24"
          fontFamily="Manrope, sans-serif"
        >
          BAT
        </text>
      </g>

      {/* Active Bowling Marker Ring */}
      <circle
        cx="280"
        cy="268"
        r="19"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* Waiting + Active Bowlers */}
      {bowlers.map((num, index) => {
        const isActive = num === activeBowler;
        // Spread waiting bowlers neatly along an arc near the bottom-left / bottom-right boundary
        const angleSpread = Math.min(Math.PI * 0.72, totalBowlers * 0.24);
        const startAngle = Math.PI / 2 - angleSpread / 2;
        const ratio = totalBowlers === 1 ? 0.5 : index / (totalBowlers - 1);
        const angle = startAngle + ratio * angleSpread;

        const waitX = 280 + Math.cos(angle) * 195;
        const waitY = 190 + Math.sin(angle) * 124;

        const targetX = isActive ? 280 : waitX;
        const targetY = isActive ? 268 : waitY;

        return (
          <g
            key={num}
            style={{
              transform: `translate(${targetX}px, ${targetY}px)`,
              transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <circle
              cx="0"
              cy="0"
              r={isActive ? 15 : 13}
              fill={isActive ? '#102D24' : '#FFFFFF'}
              stroke={isActive ? '#FFFFFF' : '#102D24'}
              strokeWidth={isActive ? '2.5' : '1.5'}
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={isActive ? '#FFFFFF' : '#102D24'}
              fontFamily="Manrope, sans-serif"
            >
              {num}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

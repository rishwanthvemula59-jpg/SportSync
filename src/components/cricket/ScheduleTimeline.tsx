import React from 'react';

interface ScheduleRow {
  label: string;
  interval: number;
}

interface ScheduleTimelineProps {
  rows: ScheduleRow[];
  commonDay: number;
  currentDay: number | null;
}

export const ScheduleTimeline: React.FC<ScheduleTimelineProps> = ({
  rows,
  commonDay,
  currentDay,
}) => {
  // Keep timeline readable even when LCM is large
  const displayMax = commonDay;
  const minBoardWidth = Math.max(680, Math.min(1800, displayMax * 26));
  const tickStep =
    displayMax <= 24 ? 2 : displayMax <= 60 ? 5 : displayMax <= 120 ? 10 : 20;

  const ticks: number[] = [0];
  for (let d = tickStep; d < displayMax; d += tickStep) {
    ticks.push(d);
  }
  if (ticks[ticks.length - 1] !== displayMax) {
    ticks.push(displayMax);
  }

  const getPercent = (day: number) => `${(day / displayMax) * 100}%`;

  return (
    <div className="timeline-wrapper">
      <div className="timeline-board" style={{ minWidth: `${minBoardWidth}px` }}>
        {/* Day axis header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '120px 1fr',
            paddingBottom: '12px',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <span className="field-hint">Day</span>
          <div style={{ position: 'relative', height: '20px' }}>
            {ticks.map((tick) => (
              <span
                key={tick}
                className="tabular-nums"
                style={{
                  position: 'absolute',
                  left: getPercent(tick),
                  transform:
                    tick === 0
                      ? 'translateX(0)'
                      : tick === displayMax
                        ? 'translateX(-100%)'
                        : 'translateX(-50%)',
                  fontSize: '12px',
                  fontWeight: tick === displayMax ? 700 : 500,
                  color:
                    tick === displayMax
                      ? 'var(--color-green)'
                      : 'var(--color-text-secondary)',
                }}
              >
                {tick}
              </span>
            ))}
          </div>
        </div>

        {/* Team rows */}
        {rows.map((row) => {
          const days: number[] = [];
          for (let d = 0; d <= displayMax; d += row.interval) {
            days.push(d);
          }

          return (
            <div key={row.label} className="timeline-row">
              <div>
                <div className="timeline-row-label">{row.label}</div>
                <div className="timeline-row-sub">Every {row.interval}d</div>
              </div>
              <div className="timeline-track">
                <div className="timeline-axis-line" />

                {/* Common day vertical indicator */}
                <div
                  style={{
                    position: 'absolute',
                    left: getPercent(displayMax),
                    top: '-16px',
                    bottom: '-16px',
                    width: '2px',
                    backgroundColor: 'var(--color-green)',
                    opacity: 0.45,
                  }}
                />

                {/* Active play cursor */}
                {currentDay !== null && (
                  <div
                    style={{
                      position: 'absolute',
                      left: getPercent(currentDay),
                      top: '-16px',
                      bottom: '-16px',
                      width: '2px',
                      backgroundColor: 'var(--color-forest)',
                      opacity: 0.75,
                    }}
                  />
                )}

                {days.map((day) => {
                  const isCommon = day === displayMax;
                  const isCurrentMatch =
                    currentDay !== null && currentDay === day;

                  return (
                    <div
                      key={day}
                      title={`${row.label}: Day ${day}`}
                      className={`timeline-marker${isCommon ? ' common' : ''}${
                        isCurrentMatch ? ' active' : ''
                      }`}
                      style={{ left: getPercent(day) }}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

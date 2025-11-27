import React from 'react';
import type { Shot } from '../types';
import './KorfballField.css';

interface KorfballFieldProps {
  shots: Shot[];
  onFieldClick: (x: number, y: number, zone: 'attack' | 'defense') => void;
  showHeatmap?: boolean;
  selectedPlayerId?: string | null;
}

export const KorfballField: React.FC<KorfballFieldProps> = ({
  shots,
  onFieldClick,
  showHeatmap = false,
  selectedPlayerId = null,
}) => {
  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();

    // Calculate percentage position (0-100)
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Determine zone based on x position (left half = attack, right half = defense)
    const zone = x < 50 ? 'attack' : 'defense';

    onFieldClick(x, y, zone);
  };

  // Filter shots if a player is selected
  const displayedShots = selectedPlayerId
    ? shots.filter(s => s.playerId === selectedPlayerId)
    : shots;

  // Generate heatmap data
  const getHeatmapOpacity = (gridX: number, gridY: number) => {
    if (!showHeatmap) return 0;

    const gridSize = 10; // 10x10 grid
    const shotsInCell = displayedShots.filter(shot => {
      const shotGridX = Math.floor(shot.x / gridSize);
      const shotGridY = Math.floor(shot.y / gridSize);
      return shotGridX === gridX && shotGridY === gridY;
    });

    return Math.min(shotsInCell.length * 0.2, 1);
  };

  return (
    <div className="korfball-field-container">
      <svg
        viewBox="0 0 100 50"
        className="korfball-field"
        onClick={handleClick}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Gras achtergrond */}
        <rect x="0" y="0" width="100" height="50" fill="#4a9f4a" />

        {/* Veldlijnen */}
        {/* Buitenlijnen */}
        <rect
          x="1"
          y="1"
          width="98"
          height="48"
          fill="none"
          stroke="white"
          strokeWidth="0.3"
        />

        {/* Middenlijn */}
        <line
          x1="50"
          y1="1"
          x2="50"
          y2="49"
          stroke="white"
          strokeWidth="0.3"
        />

        {/* Strafworpgebied links (cirkel rond de paal) */}
        <circle
          cx="16.67"
          cy="25"
          r="6.25"
          fill="none"
          stroke="white"
          strokeWidth="0.2"
          strokeDasharray="0.5,0.5"
        />

        {/* Strafworpgebied rechts */}
        <circle
          cx="83.33"
          cy="25"
          r="6.25"
          fill="none"
          stroke="white"
          strokeWidth="0.2"
          strokeDasharray="0.5,0.5"
        />

        {/* Korf/paal links (op 1/3 van het vak) */}
        <g className="korf korf-left">
          {/* Paal */}
          <rect x="16.17" y="22" width="1" height="6" fill="#8B4513" />
          {/* Korf ring */}
          <ellipse cx="16.67" cy="22" rx="1.5" ry="0.5" fill="none" stroke="#FF6600" strokeWidth="0.3" />
          {/* Net indicatie */}
          <path
            d="M 15.17 22 Q 16.67 24 18.17 22"
            fill="none"
            stroke="#FF6600"
            strokeWidth="0.2"
          />
        </g>

        {/* Korf/paal rechts */}
        <g className="korf korf-right">
          {/* Paal */}
          <rect x="82.83" y="22" width="1" height="6" fill="#8B4513" />
          {/* Korf ring */}
          <ellipse cx="83.33" cy="22" rx="1.5" ry="0.5" fill="none" stroke="#FF6600" strokeWidth="0.3" />
          {/* Net indicatie */}
          <path
            d="M 81.83 22 Q 83.33 24 84.83 22"
            fill="none"
            stroke="#FF6600"
            strokeWidth="0.2"
          />
        </g>

        {/* Zone labels */}
        <text x="25" y="5" fill="white" fontSize="2.5" fontWeight="bold" textAnchor="middle">
          AANVAL
        </text>
        <text x="75" y="5" fill="white" fontSize="2.5" fontWeight="bold" textAnchor="middle">
          VERDEDIGING
        </text>

        {/* Heatmap overlay */}
        {showHeatmap && Array.from({ length: 10 }, (_, gridX) =>
          Array.from({ length: 5 }, (_, gridY) => {
            const opacity = getHeatmapOpacity(gridX, gridY);
            if (opacity === 0) return null;
            return (
              <rect
                key={`heat-${gridX}-${gridY}`}
                x={gridX * 10}
                y={gridY * 10}
                width={10}
                height={10}
                fill="red"
                opacity={opacity * 0.5}
                pointerEvents="none"
              />
            );
          })
        )}

        {/* Shot markers */}
        {displayedShots.map((shot) => (
          <g key={shot.id} className="shot-marker">
            <circle
              cx={shot.x}
              cy={shot.y / 2} // Adjust for viewBox ratio
              r="1.2"
              fill={shot.result === 'goal' ? '#22c55e' : '#ef4444'}
              stroke="white"
              strokeWidth="0.2"
              opacity="0.9"
            />
            {shot.result === 'goal' && (
              <text
                x={shot.x}
                y={shot.y / 2 + 0.4}
                fill="white"
                fontSize="1"
                textAnchor="middle"
              >
                ✓
              </text>
            )}
          </g>
        ))}
      </svg>

      {/* Legenda */}
      <div className="field-legend">
        <div className="legend-item">
          <span className="legend-dot goal"></span>
          <span>Doelpunt</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot miss"></span>
          <span>Gemist/Geblokt</span>
        </div>
      </div>
    </div>
  );
};

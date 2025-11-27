import React from 'react';
import type { Shot, Player } from '../types';
import { SHOT_TYPE_LABELS } from '../types';
import { calculatePlayerStats, calculateTeamStats } from '../utils/helpers';
import { exportToCSV, exportToJSON } from '../utils/export';
import './Statistics.css';

interface StatisticsProps {
  shots: Shot[];
  players: Player[];
  onPlayerSelect: (playerId: string | null) => void;
  selectedPlayerId: string | null;
}

export const Statistics: React.FC<StatisticsProps> = ({
  shots,
  players,
  onPlayerSelect,
  selectedPlayerId,
}) => {
  const playerStats = calculatePlayerStats(shots, players);
  const teamStats = calculateTeamStats(shots);

  const handleExportCSV = () => {
    exportToCSV(shots, players);
  };

  const handleExportJSON = () => {
    exportToJSON(shots, players);
  };

  return (
    <div className="statistics">
      {/* Team Overview */}
      <div className="stats-section team-overview">
        <h3>Team Overzicht</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-value">{teamStats.totalShots}</span>
            <span className="stat-label">Totaal Schoten</span>
          </div>
          <div className="stat-card highlight-green">
            <span className="stat-value">{teamStats.goals}</span>
            <span className="stat-label">Doelpunten</span>
          </div>
          <div className="stat-card highlight-red">
            <span className="stat-value">{teamStats.misses + teamStats.blocked + teamStats.saved}</span>
            <span className="stat-label">Gemist</span>
          </div>
          <div className="stat-card highlight-blue">
            <span className="stat-value">{teamStats.scorePercentage}%</span>
            <span className="stat-label">Score %</span>
          </div>
        </div>

        {/* Shot Types Distribution */}
        <div className="type-distribution">
          <h4>Verdeling per Type</h4>
          <div className="type-bars">
            {Object.entries(teamStats.shotsByType).map(([type, count]) => {
              const percentage = teamStats.totalShots > 0
                ? Math.round((count / teamStats.totalShots) * 100)
                : 0;
              return (
                <div key={type} className="type-bar-row">
                  <span className="type-label">{SHOT_TYPE_LABELS[type as keyof typeof SHOT_TYPE_LABELS]}</span>
                  <div className="type-bar-container">
                    <div
                      className="type-bar"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="type-count">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Zone Distribution */}
        <div className="zone-distribution">
          <h4>Verdeling per Vak</h4>
          <div className="zone-stats">
            <div className="zone-stat">
              <span className="zone-name">Aanvalsvak</span>
              <span className="zone-count">{teamStats.shotsByZone.attack}</span>
            </div>
            <div className="zone-stat">
              <span className="zone-name">Verdedigingsvak</span>
              <span className="zone-count">{teamStats.shotsByZone.defense}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Player Stats */}
      <div className="stats-section player-stats">
        <div className="section-header">
          <h3>Speler Statistieken</h3>
          {selectedPlayerId && (
            <button className="clear-filter" onClick={() => onPlayerSelect(null)}>
              Filter wissen
            </button>
          )}
        </div>

        {playerStats.length === 0 ? (
          <p className="empty-message">Geen spelers met schoten</p>
        ) : (
          <div className="player-stats-table">
            <div className="table-header">
              <span>Speler</span>
              <span>Schoten</span>
              <span>Goals</span>
              <span>Score %</span>
            </div>
            {playerStats.filter(s => s.totalShots > 0).map((stats) => (
              <div
                key={stats.playerId}
                className={`table-row ${selectedPlayerId === stats.playerId ? 'selected' : ''}`}
                onClick={() => onPlayerSelect(
                  selectedPlayerId === stats.playerId ? null : stats.playerId
                )}
              >
                <span className="player-info">
                  <span className="player-num">#{stats.playerNumber}</span>
                  {stats.playerName}
                </span>
                <span>{stats.totalShots}</span>
                <span className="goals-cell">{stats.goals}</span>
                <span className="percentage-cell">
                  <span
                    className="percentage-bar"
                    style={{
                      width: `${stats.scorePercentage}%`,
                      background: stats.scorePercentage >= 50 ? '#22c55e' : '#f59e0b',
                    }}
                  />
                  {stats.scorePercentage}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Export Options */}
      <div className="stats-section export-section">
        <h3>Exporteren</h3>
        <div className="export-buttons">
          <button className="export-btn csv" onClick={handleExportCSV}>
            📊 Export CSV
          </button>
          <button className="export-btn json" onClick={handleExportJSON}>
            📁 Export JSON
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import type { Shot, Player } from '../types';
import { SHOT_TYPE_LABELS, SHOT_RESULT_LABELS } from '../types';
import './ShotLog.css';

interface ShotLogProps {
  shots: Shot[];
  players: Player[];
  onDeleteShot: (shotId: string) => void;
}

export const ShotLog: React.FC<ShotLogProps> = ({ shots, players, onDeleteShot }) => {
  const getPlayerName = (playerId: string) => {
    const player = players.find(p => p.id === playerId);
    return player ? `#${player.number} ${player.name}` : 'Onbekend';
  };

  const formatTime = (date: Date) => {
    const d = new Date(date);
    return d.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
  };

  if (shots.length === 0) {
    return (
      <div className="shot-log empty">
        <p>Nog geen schoten geregistreerd</p>
        <p className="hint">Klik op het veld om een schot te registreren</p>
      </div>
    );
  }

  return (
    <div className="shot-log">
      <div className="log-header">
        <h3>Schoten Log</h3>
        <span className="shot-count">{shots.length} schoten</span>
      </div>
      <div className="log-list">
        {[...shots].reverse().map((shot) => (
          <div key={shot.id} className={`log-item result-${shot.result}`}>
            <div className="log-main">
              <span className={`result-indicator ${shot.result}`}>
                {shot.result === 'goal' ? '✓' : '✗'}
              </span>
              <div className="log-details">
                <span className="player-name">{getPlayerName(shot.playerId)}</span>
                <span className="shot-type">{SHOT_TYPE_LABELS[shot.type]}</span>
              </div>
              <span className={`result-badge ${shot.result}`}>
                {SHOT_RESULT_LABELS[shot.result]}
              </span>
            </div>
            <div className="log-meta">
              <span className="meta-item">
                📍 {shot.zone === 'attack' ? 'Aanval' : 'Verdediging'}
              </span>
              <span className="meta-item">
                🕐 {formatTime(shot.timestamp)}
              </span>
              <span className="meta-item">
                Helft {shot.half}
              </span>
              <button
                className="delete-shot-btn"
                onClick={() => onDeleteShot(shot.id)}
                title="Verwijder schot"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

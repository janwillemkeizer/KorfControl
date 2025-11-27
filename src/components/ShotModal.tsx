import React, { useState } from 'react';
import type { Player, ShotType, ShotResult } from '../types';
import { SHOT_TYPE_LABELS, SHOT_RESULT_LABELS } from '../types';
import './ShotModal.css';

interface ShotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (playerId: string, type: ShotType, result: ShotResult) => void;
  players: Player[];
  position: { x: number; y: number };
  zone: 'attack' | 'defense';
}

export const ShotModal: React.FC<ShotModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  players,
  position,
  zone,
}) => {
  const [selectedPlayer, setSelectedPlayer] = useState<string>('');
  const [shotType, setShotType] = useState<ShotType>('afstandsschot');
  const [shotResult, setShotResult] = useState<ShotResult>('goal');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlayer) {
      alert('Selecteer een speler');
      return;
    }
    onSubmit(selectedPlayer, shotType, shotResult);
    resetForm();
  };

  const resetForm = () => {
    setSelectedPlayer('');
    setShotType('afstandsschot');
    setShotResult('goal');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Schot Registreren</h2>
          <button className="close-button" onClick={handleClose}>×</button>
        </div>

        <div className="shot-info">
          <span className="info-badge">
            Positie: {position.x.toFixed(0)}%, {position.y.toFixed(0)}%
          </span>
          <span className={`info-badge zone-${zone}`}>
            {zone === 'attack' ? 'Aanvalsvak' : 'Verdedigingsvak'}
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Speler *</label>
            <div className="player-grid">
              {players
                .sort((a, b) => a.number - b.number)
                .map((player) => (
                  <button
                    key={player.id}
                    type="button"
                    className={`player-button ${selectedPlayer === player.id ? 'selected' : ''}`}
                    onClick={() => setSelectedPlayer(player.id)}
                  >
                    <span className="player-num">#{player.number}</span>
                    <span className="player-name">{player.name}</span>
                  </button>
                ))}
            </div>
          </div>

          <div className="form-group">
            <label>Type Schot</label>
            <div className="button-group">
              {(Object.keys(SHOT_TYPE_LABELS) as ShotType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`type-button ${shotType === type ? 'selected' : ''}`}
                  onClick={() => setShotType(type)}
                >
                  {SHOT_TYPE_LABELS[type]}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Resultaat</label>
            <div className="result-group">
              {(Object.keys(SHOT_RESULT_LABELS) as ShotResult[]).map((result) => (
                <button
                  key={result}
                  type="button"
                  className={`result-button ${shotResult === result ? 'selected' : ''} result-${result}`}
                  onClick={() => setShotResult(result)}
                >
                  {SHOT_RESULT_LABELS[result]}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={handleClose}>
              Annuleren
            </button>
            <button type="submit" className="submit-button">
              Registreren
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

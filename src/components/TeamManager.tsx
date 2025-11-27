import React, { useState } from 'react';
import type { Team, Player } from '../types';
import { generateId } from '../utils/helpers';
import './TeamManager.css';

interface TeamManagerProps {
  teams: Team[];
  onTeamsChange: (teams: Team[]) => void;
  selectedTeam: Team | null;
  onSelectTeam: (team: Team | null) => void;
}

export const TeamManager: React.FC<TeamManagerProps> = ({
  teams,
  onTeamsChange,
  selectedTeam,
  onSelectTeam,
}) => {
  const [isAddingTeam, setIsAddingTeam] = useState(false);
  const [isAddingPlayer, setIsAddingPlayer] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [newPlayer, setNewPlayer] = useState({ name: '', number: '', gender: 'M' as 'M' | 'V' });
  
  const handleAddTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;

    const newTeam: Team = {
      id: generateId(),
      name: newTeamName.trim(),
      players: [],
    };

    onTeamsChange([...teams, newTeam]);
    setNewTeamName('');
    setIsAddingTeam(false);
    onSelectTeam(newTeam);
  };

  const handleDeleteTeam = (teamId: string) => {
    if (!confirm('Weet je zeker dat je dit team wilt verwijderen?')) return;

    const updatedTeams = teams.filter(t => t.id !== teamId);
    onTeamsChange(updatedTeams);

    if (selectedTeam?.id === teamId) {
      onSelectTeam(updatedTeams[0] || null);
    }
  };

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeam || !newPlayer.name.trim() || !newPlayer.number) return;

    const player: Player = {
      id: generateId(),
      name: newPlayer.name.trim(),
      number: parseInt(newPlayer.number),
      gender: newPlayer.gender,
      teamId: selectedTeam.id,
    };

    const updatedTeams = teams.map(team => {
      if (team.id === selectedTeam.id) {
        return { ...team, players: [...team.players, player] };
      }
      return team;
    });

    onTeamsChange(updatedTeams);
    onSelectTeam(updatedTeams.find(t => t.id === selectedTeam.id) || null);
    setNewPlayer({ name: '', number: '', gender: 'M' });
    setIsAddingPlayer(false);
  };

  const handleDeletePlayer = (playerId: string) => {
    if (!selectedTeam) return;

    const updatedTeams = teams.map(team => {
      if (team.id === selectedTeam.id) {
        return {
          ...team,
          players: team.players.filter(p => p.id !== playerId),
        };
      }
      return team;
    });

    onTeamsChange(updatedTeams);
    onSelectTeam(updatedTeams.find(t => t.id === selectedTeam.id) || null);
  };

  return (
    <div className="team-manager">
      <div className="team-selector">
        <h3>Teams</h3>
        <div className="team-list">
          {teams.map(team => (
            <div
              key={team.id}
              className={`team-item ${selectedTeam?.id === team.id ? 'selected' : ''}`}
            >
              <button
                className="team-name-btn"
                onClick={() => onSelectTeam(team)}
              >
                {team.name}
                <span className="player-count">({team.players.length} spelers)</span>
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDeleteTeam(team.id)}
                title="Verwijder team"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {isAddingTeam ? (
          <form onSubmit={handleAddTeam} className="add-form">
            <input
              type="text"
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              placeholder="Team naam"
              autoFocus
            />
            <div className="form-actions">
              <button type="submit" className="btn-primary">Toevoegen</button>
              <button type="button" className="btn-secondary" onClick={() => setIsAddingTeam(false)}>
                Annuleren
              </button>
            </div>
          </form>
        ) : (
          <button className="add-btn" onClick={() => setIsAddingTeam(true)}>
            + Nieuw Team
          </button>
        )}
      </div>

      {selectedTeam && (
        <div className="player-manager">
          <h3>Spelers - {selectedTeam.name}</h3>
          <div className="player-list">
            {selectedTeam.players
              .sort((a, b) => a.number - b.number)
              .map(player => (
                <div key={player.id} className="player-item">
                  <span className="player-number">#{player.number}</span>
                  <span className="player-name">{player.name}</span>
                  <span className={`player-gender gender-${player.gender}`}>
                    {player.gender}
                  </span>
                  <button
                    className="delete-btn small"
                    onClick={() => handleDeletePlayer(player.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            {selectedTeam.players.length === 0 && (
              <p className="empty-message">Nog geen spelers toegevoegd</p>
            )}
          </div>

          {isAddingPlayer ? (
            <form onSubmit={handleAddPlayer} className="add-form player-form">
              <input
                type="text"
                value={newPlayer.name}
                onChange={(e) => setNewPlayer({ ...newPlayer, name: e.target.value })}
                placeholder="Naam"
                required
              />
              <input
                type="number"
                value={newPlayer.number}
                onChange={(e) => setNewPlayer({ ...newPlayer, number: e.target.value })}
                placeholder="Nr"
                min="1"
                max="99"
                required
              />
              <select
                value={newPlayer.gender}
                onChange={(e) => setNewPlayer({ ...newPlayer, gender: e.target.value as 'M' | 'V' })}
              >
                <option value="M">M</option>
                <option value="V">V</option>
              </select>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Toevoegen</button>
                <button type="button" className="btn-secondary" onClick={() => setIsAddingPlayer(false)}>
                  Annuleren
                </button>
              </div>
            </form>
          ) : (
            <button className="add-btn" onClick={() => setIsAddingPlayer(true)}>
              + Speler Toevoegen
            </button>
          )}
        </div>
      )}
    </div>
  );
};

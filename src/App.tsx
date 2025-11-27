import { useState } from 'react';
import type { Team, Shot, ShotType, ShotResult, Player } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateId } from './utils/helpers';
import { KorfballField } from './components/KorfballField';
import { ShotModal } from './components/ShotModal';
import { TeamManager } from './components/TeamManager';
import { ShotLog } from './components/ShotLog';
import { Statistics } from './components/Statistics';
import './App.css';

type TabType = 'field' | 'teams' | 'stats';

function App() {
  // Persistent state
  const [teams, setTeams] = useLocalStorage<Team[]>('korfcontrol-teams', []);
  const [shots, setShots] = useLocalStorage<Shot[]>('korfcontrol-shots', []);
  const [currentHalf, setCurrentHalf] = useLocalStorage<1 | 2>('korfcontrol-half', 1);

  // UI state
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(teams[0] || null);
  const [activeTab, setActiveTab] = useState<TabType>('field');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clickPosition, setClickPosition] = useState({ x: 0, y: 0 });
  const [clickZone, setClickZone] = useState<'attack' | 'defense'>('attack');

  // Handle field click - open shot registration modal
  const handleFieldClick = (x: number, y: number, zone: 'attack' | 'defense') => {
    if (!selectedTeam || selectedTeam.players.length === 0) {
      alert('Selecteer eerst een team met spelers voordat je schoten kunt registreren.');
      setActiveTab('teams');
      return;
    }
    setClickPosition({ x, y });
    setClickZone(zone);
    setIsModalOpen(true);
  };

  // Handle shot submission
  const handleShotSubmit = (playerId: string, type: ShotType, result: ShotResult) => {
    const newShot: Shot = {
      id: generateId(),
      playerId,
      teamId: selectedTeam?.id || '',
      x: clickPosition.x,
      y: clickPosition.y,
      type,
      result,
      timestamp: new Date(),
      zone: clickZone,
      half: currentHalf,
      matchId: 'current', // TODO: Match management
    };

    setShots([...shots, newShot]);
    setIsModalOpen(false);
  };

  // Delete a shot
  const handleDeleteShot = (shotId: string) => {
    if (confirm('Weet je zeker dat je dit schot wilt verwijderen?')) {
      setShots(shots.filter(s => s.id !== shotId));
    }
  };

  // Clear all shots
  const handleClearShots = () => {
    if (confirm('Weet je zeker dat je alle schoten wilt wissen? Dit kan niet ongedaan worden gemaakt.')) {
      setShots([]);
      setSelectedPlayerId(null);
    }
  };

  // Get all players from selected team
  const currentPlayers: Player[] = selectedTeam?.players || [];

  // Filter shots for current team
  const teamShots = selectedTeam
    ? shots.filter(s => s.teamId === selectedTeam.id)
    : [];

  // Calculate score from shots
  const goals = teamShots.filter(s => s.result === 'goal').length;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="logo-icon">🥅</span>
            KorfControl
          </h1>
          <p className="app-subtitle">Quick and Easy Statistics</p>
        </div>

        {/* Team selector in header */}
        {teams.length > 0 && (
          <div className="header-team-selector">
            <select
              value={selectedTeam?.id || ''}
              onChange={(e) => {
                const team = teams.find(t => t.id === e.target.value);
                setSelectedTeam(team || null);
                setSelectedPlayerId(null);
              }}
            >
              <option value="">Selecteer team...</option>
              {teams.map(team => (
                <option key={team.id} value={team.id}>
                  {team.name} ({team.players.length} spelers)
                </option>
              ))}
            </select>
          </div>
        )}
      </header>

      {/* Navigation */}
      <nav className="app-nav">
        <button
          className={`nav-btn ${activeTab === 'field' ? 'active' : ''}`}
          onClick={() => setActiveTab('field')}
        >
          🏟️ Veld
        </button>
        <button
          className={`nav-btn ${activeTab === 'teams' ? 'active' : ''}`}
          onClick={() => setActiveTab('teams')}
        >
          👥 Teams
        </button>
        <button
          className={`nav-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          📊 Statistieken
        </button>
      </nav>

      {/* Main content */}
      <main className="app-main">
        {activeTab === 'field' && (
          <div className="field-view">
            {/* Field controls */}
            <div className="field-controls">
              <div className="control-group">
                <label className="control-label">Helft:</label>
                <div className="half-toggle">
                  <button
                    className={currentHalf === 1 ? 'active' : ''}
                    onClick={() => setCurrentHalf(1)}
                  >
                    1e Helft
                  </button>
                  <button
                    className={currentHalf === 2 ? 'active' : ''}
                    onClick={() => setCurrentHalf(2)}
                  >
                    2e Helft
                  </button>
                </div>
              </div>

              <div className="control-group">
                <label className="toggle-label">
                  <input
                    type="checkbox"
                    checked={showHeatmap}
                    onChange={(e) => setShowHeatmap(e.target.checked)}
                  />
                  <span>Heatmap</span>
                </label>
              </div>

              <div className="score-display">
                <span className="score-label">Doelpunten:</span>
                <span className="score-value">{goals}</span>
              </div>

              {teamShots.length > 0 && (
                <button className="clear-btn" onClick={handleClearShots}>
                  🗑️ Wis Schoten
                </button>
              )}
            </div>

            {/* Korfball field */}
            <KorfballField
              shots={teamShots}
              onFieldClick={handleFieldClick}
              showHeatmap={showHeatmap}
              selectedPlayerId={selectedPlayerId}
            />

            {/* Shot log */}
            <div className="shot-log-container">
              <ShotLog
                shots={teamShots}
                players={currentPlayers}
                onDeleteShot={handleDeleteShot}
              />
            </div>
          </div>
        )}

        {activeTab === 'teams' && (
          <TeamManager
            teams={teams}
            onTeamsChange={setTeams}
            selectedTeam={selectedTeam}
            onSelectTeam={setSelectedTeam}
          />
        )}

        {activeTab === 'stats' && (
          <Statistics
            shots={teamShots}
            players={currentPlayers}
            onPlayerSelect={(id) => {
              setSelectedPlayerId(id);
              if (id) setActiveTab('field');
            }}
            selectedPlayerId={selectedPlayerId}
          />
        )}
      </main>

      {/* Shot registration modal */}
      <ShotModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleShotSubmit}
        players={currentPlayers}
        position={clickPosition}
        zone={clickZone}
      />

      {/* Footer */}
      <footer className="app-footer">
        <p>KorfControl - Korfbal Statistieken Tool</p>
      </footer>
    </div>
  );
}

export default App;

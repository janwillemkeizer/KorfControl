import type { Shot, Player, ShotType } from '../types';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export interface PlayerStats {
  playerId: string;
  playerName: string;
  playerNumber: number;
  totalShots: number;
  goals: number;
  misses: number;
  blocked: number;
  saved: number;
  scorePercentage: number;
  shotsByType: Record<ShotType, number>;
}

export function calculatePlayerStats(shots: Shot[], players: Player[]): PlayerStats[] {
  const playerMap = new Map<string, PlayerStats>();

  // Initialize all players
  players.forEach(player => {
    playerMap.set(player.id, {
      playerId: player.id,
      playerName: player.name,
      playerNumber: player.number,
      totalShots: 0,
      goals: 0,
      misses: 0,
      blocked: 0,
      saved: 0,
      scorePercentage: 0,
      shotsByType: {
        afstandsschot: 0,
        doorloopbal: 0,
        strafworp: 0,
        vrije_bal: 0,
        rebound: 0,
        penalty: 0,
      },
    });
  });

  // Count shots
  shots.forEach(shot => {
    const stats = playerMap.get(shot.playerId);
    if (stats) {
      stats.totalShots++;
      stats.shotsByType[shot.type]++;

      switch (shot.result) {
        case 'goal':
          stats.goals++;
          break;
        case 'miss':
          stats.misses++;
          break;
        case 'blocked':
          stats.blocked++;
          break;
        case 'saved':
          stats.saved++;
          break;
      }
    }
  });

  // Calculate percentages
  playerMap.forEach(stats => {
    stats.scorePercentage = stats.totalShots > 0
      ? Math.round((stats.goals / stats.totalShots) * 100)
      : 0;
  });

  return Array.from(playerMap.values()).sort((a, b) => b.totalShots - a.totalShots);
}

export interface TeamStats {
  totalShots: number;
  goals: number;
  misses: number;
  blocked: number;
  saved: number;
  scorePercentage: number;
  shotsByType: Record<ShotType, number>;
  shotsByZone: {
    attack: number;
    defense: number;
  };
}

export function calculateTeamStats(shots: Shot[]): TeamStats {
  const stats: TeamStats = {
    totalShots: shots.length,
    goals: 0,
    misses: 0,
    blocked: 0,
    saved: 0,
    scorePercentage: 0,
    shotsByType: {
      afstandsschot: 0,
      doorloopbal: 0,
      strafworp: 0,
      vrije_bal: 0,
      rebound: 0,
      penalty: 0,
    },
    shotsByZone: {
      attack: 0,
      defense: 0,
    },
  };

  shots.forEach(shot => {
    stats.shotsByType[shot.type]++;
    stats.shotsByZone[shot.zone]++;

    switch (shot.result) {
      case 'goal':
        stats.goals++;
        break;
      case 'miss':
        stats.misses++;
        break;
      case 'blocked':
        stats.blocked++;
        break;
      case 'saved':
        stats.saved++;
        break;
    }
  });

  stats.scorePercentage = stats.totalShots > 0
    ? Math.round((stats.goals / stats.totalShots) * 100)
    : 0;

  return stats;
}

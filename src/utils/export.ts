import type { Shot, Player } from '../types';
import { SHOT_TYPE_LABELS, SHOT_RESULT_LABELS } from '../types';

export function exportToJSON(shots: Shot[], players: Player[]): void {
  const data = {
    exportDate: new Date().toISOString(),
    shots: shots.map(shot => ({
      ...shot,
      playerName: players.find(p => p.id === shot.playerId)?.name || 'Onbekend',
    })),
    summary: {
      totalShots: shots.length,
      goals: shots.filter(s => s.result === 'goal').length,
      misses: shots.filter(s => s.result === 'miss').length,
      blocked: shots.filter(s => s.result === 'blocked').length,
      saved: shots.filter(s => s.result === 'saved').length,
    },
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  downloadBlob(blob, `korfcontrol-export-${formatDate(new Date())}.json`);
}

export function exportToCSV(shots: Shot[], players: Player[]): void {
  const headers = ['ID', 'Speler', 'Rugnummer', 'X', 'Y', 'Type', 'Resultaat', 'Zone', 'Helft', 'Tijdstip'];

  const rows = shots.map(shot => {
    const player = players.find(p => p.id === shot.playerId);
    return [
      shot.id,
      player?.name || 'Onbekend',
      player?.number || '',
      shot.x.toFixed(1),
      shot.y.toFixed(1),
      SHOT_TYPE_LABELS[shot.type],
      SHOT_RESULT_LABELS[shot.result],
      shot.zone === 'attack' ? 'Aanval' : 'Verdediging',
      shot.half,
      new Date(shot.timestamp).toLocaleString('nl-NL'),
    ];
  });

  const csvContent = [
    headers.join(';'),
    ...rows.map(row => row.join(';'))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, `korfcontrol-export-${formatDate(new Date())}.csv`);
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

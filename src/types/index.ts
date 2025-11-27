// Speler definitie
export interface Player {
  id: string;
  name: string;
  number: number;
  gender: 'M' | 'V';
  teamId: string;
}

// Team definitie
export interface Team {
  id: string;
  name: string;
  players: Player[];
}

// Type schot opties
export type ShotType =
  | 'afstandsschot'
  | 'doorloopbal'
  | 'strafworp'
  | 'vrije_bal'
  | 'rebound'
  | 'penalty';

// Resultaat van schot
export type ShotResult =
  | 'goal'
  | 'miss'
  | 'blocked'
  | 'saved';

// Shot event met alle details
export interface Shot {
  id: string;
  playerId: string;
  teamId: string;
  x: number; // 0-100 percentage van veld breedte
  y: number; // 0-100 percentage van veld hoogte
  type: ShotType;
  result: ShotResult;
  timestamp: Date;
  zone: 'attack' | 'defense'; // Welk vak
  half: 1 | 2; // Eerste of tweede helft
  matchId: string;
}

// Wedstrijd definitie
export interface Match {
  id: string;
  date: Date;
  homeTeam: Team;
  awayTeam: Team;
  shots: Shot[];
  homeScore: number;
  awayScore: number;
  currentHalf: 1 | 2;
}

// App state
export interface AppState {
  currentMatch: Match | null;
  teams: Team[];
  selectedTeam: Team | null;
  isRecording: boolean;
}

// Shot type labels in Nederlands
export const SHOT_TYPE_LABELS: Record<ShotType, string> = {
  afstandsschot: 'Afstandsschot',
  doorloopbal: 'Doorloopbal',
  strafworp: 'Strafworp',
  vrije_bal: 'Vrije bal',
  rebound: 'Rebound',
  penalty: 'Penalty',
};

// Shot result labels in Nederlands
export const SHOT_RESULT_LABELS: Record<ShotResult, string> = {
  goal: 'Doelpunt',
  miss: 'Gemist',
  blocked: 'Geblokt',
  saved: 'Verdedigd',
};

export type ObjectiveType = "baron" | "dragon";

export type SmiteTier = "base" | "unleashed" | "primal";

export type RoundState = "active" | "ended";

export type RoundResult = "success" | "too-early" | "too-late";

export type Difficulty = "easy" | "normal" | "hard";

export type SmiteKey = "D" | "F";

export interface SmiteOption {
  tier: SmiteTier;
  label: string;
  damage: number;
}

export interface Settings {
  smiteKey: SmiteKey;
  difficulty: Difficulty;
}

export interface Stats {
  totalRounds: number;
  successfulSecures: number;
}

export interface RoundData {
  id: string;
  objective: ObjectiveType;
  objectiveName: string;
  maxHp: number;
  currentHp: number;
  smite: SmiteOption;
  state: RoundState;
  result: RoundResult | null;
  smiteUsed: boolean;
}

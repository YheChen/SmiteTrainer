import {
  Difficulty,
  ObjectiveType,
  RoundData,
  RoundResult,
  SmiteOption,
} from "@/lib/types";

const OBJECTIVE_HP_RANGES: Record<ObjectiveType, { min: number; max: number }> =
  {
    dragon: { min: 6000, max: 10000 },
    baron: { min: 9000, max: 14000 },
  };

const DIFFICULTY_PROFILE: Record<
  Difficulty,
  {
    minDamage: number;
    maxDamage: number;
    burstChance: number;
    burstBonusMax: number;
  }
> = {
  easy: { minDamage: 35, maxDamage: 95, burstChance: 0.14, burstBonusMax: 150 },
  normal: {
    minDamage: 50,
    maxDamage: 130,
    burstChance: 0.2,
    burstBonusMax: 220,
  },
  hard: {
    minDamage: 65,
    maxDamage: 170,
    burstChance: 0.27,
    burstBonusMax: 280,
  },
};

export const SMITE_OPTIONS: SmiteOption[] = [
  { tier: "base", label: "600 Smite", damage: 600 },
  { tier: "unleashed", label: "900 Unleashed Smite", damage: 900 },
  { tier: "primal", label: "1200 Primal Smite", damage: 1200 },
];

const OBJECTIVE_NAMES: Record<ObjectiveType, string> = {
  baron: "Baron Nashor",
  dragon: "Dragon",
};

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFromArray<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function createRound(): RoundData {
  const objective = randomFromArray<ObjectiveType>(["baron", "dragon"]);
  const hpRange = OBJECTIVE_HP_RANGES[objective];
  const maxHp = randomInt(hpRange.min, hpRange.max);
  const smite = randomFromArray(SMITE_OPTIONS);

  return {
    id: `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`,
    objective,
    objectiveName: OBJECTIVE_NAMES[objective],
    maxHp,
    currentHp: maxHp,
    smite,
    state: "active",
    result: null,
    smiteUsed: false,
  };
}

export function evaluateSmite(
  currentHp: number,
  smiteDamage: number,
): RoundResult {
  return currentHp <= smiteDamage ? "success" : "too-early";
}

export function calculateTickDamage(
  currentHp: number,
  maxHp: number,
  smiteDamage: number,
  difficulty: Difficulty,
): number {
  const profile = DIFFICULTY_PROFILE[difficulty];
  const hpRatio = maxHp > 0 ? currentHp / maxHp : 0;

  const baseline = randomInt(profile.minDamage, profile.maxDamage);
  const burst =
    Math.random() < profile.burstChance
      ? randomInt(40, profile.burstBonusMax)
      : 0;

  // Add pressure near smite range to make last-second calls feel tense.
  const nearingSmiteMultiplier =
    currentHp <= smiteDamage * 1.8
      ? 1 + (1.8 - Math.max(currentHp / smiteDamage, 0.6)) * 0.4
      : 1;

  const phaseMultiplier = hpRatio > 0.6 ? 1 : hpRatio > 0.3 ? 1.08 : 1.15;

  let damage = Math.round(
    (baseline + burst) * nearingSmiteMultiplier * phaseMultiplier,
  );

  // Occasional lull prevents perfectly predictable cadence.
  if (Math.random() < 0.08) {
    damage = Math.max(18, Math.round(damage * 0.45));
  }

  return Math.max(18, damage);
}

export function formatHp(value: number): string {
  return value.toLocaleString("en-US");
}

export function calculateSuccessRate(stats: {
  totalRounds: number;
  successfulSecures: number;
}): number {
  if (stats.totalRounds === 0) {
    return 0;
  }

  return (stats.successfulSecures / stats.totalRounds) * 100;
}

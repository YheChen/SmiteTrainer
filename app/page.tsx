"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ObjectiveArena } from "@/components/ObjectiveArena";
import { ResultModal } from "@/components/ResultModal";
import { SettingsPanel } from "@/components/SettingsPanel";
import { SmiteHud } from "@/components/SmiteHud";
import { StatsPanel } from "@/components/StatsPanel";
import { calculateTickDamage, createRound, evaluateSmite } from "@/lib/game";
import { RoundData, Settings, SmiteKey, Stats } from "@/lib/types";

const SETTINGS_KEY = "smite-trainer-settings";
const STATS_KEY = "smite-trainer-stats";

const DEFAULT_SETTINGS: Settings = {
  smiteKey: "D",
  difficulty: "normal",
};

const DEFAULT_STATS: Stats = {
  totalRounds: 0,
  successfulSecures: 0,
};

function getInitialSettings(): Settings {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  const rawSettings = localStorage.getItem(SETTINGS_KEY);
  if (!rawSettings) {
    return DEFAULT_SETTINGS;
  }

  try {
    const parsed = JSON.parse(rawSettings) as Settings;
    if (
      (parsed.smiteKey === "D" || parsed.smiteKey === "F") &&
      (parsed.difficulty === "easy" ||
        parsed.difficulty === "normal" ||
        parsed.difficulty === "hard")
    ) {
      return parsed;
    }
  } catch {
    // Ignore malformed local storage and keep defaults.
  }

  return DEFAULT_SETTINGS;
}

function getInitialStats(): Stats {
  if (typeof window === "undefined") {
    return DEFAULT_STATS;
  }

  const rawStats = localStorage.getItem(STATS_KEY);
  if (!rawStats) {
    return DEFAULT_STATS;
  }

  try {
    const parsed = JSON.parse(rawStats) as Stats;
    if (
      typeof parsed.totalRounds === "number" &&
      typeof parsed.successfulSecures === "number"
    ) {
      return parsed;
    }
  } catch {
    // Ignore malformed local storage and keep defaults.
  }

  return DEFAULT_STATS;
}

export default function Home() {
  const [settings, setSettings] = useState<Settings>(() =>
    getInitialSettings(),
  );
  const [stats, setStats] = useState<Stats>(() => getInitialStats());
  const [round, setRound] = useState<RoundData>(() => createRound());

  const scoredRoundIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    if (round.state !== "active") {
      return;
    }

    const interval = setInterval(() => {
      // Bursty tick logic keeps HP decay irregular and tense around execute range.
      setRound((previous) => {
        if (previous.state !== "active") {
          return previous;
        }

        const damage = calculateTickDamage(
          previous.currentHp,
          previous.maxHp,
          previous.smite.damage,
          settings.difficulty,
        );
        const nextHp = Math.max(previous.currentHp - damage, 0);

        if (nextHp === 0 && !previous.smiteUsed) {
          return {
            ...previous,
            currentHp: 0,
            state: "ended",
            result: "too-late",
          };
        }

        return {
          ...previous,
          currentHp: nextHp,
        };
      });
    }, 95);

    return () => {
      clearInterval(interval);
    };
  }, [round.state, settings.difficulty]);

  useEffect(() => {
    if (round.state !== "ended" || !round.result) {
      return;
    }

    if (scoredRoundIdsRef.current.has(round.id)) {
      return;
    }

    scoredRoundIdsRef.current.add(round.id);

    setStats((previous) => ({
      totalRounds: previous.totalRounds + 1,
      successfulSecures:
        previous.successfulSecures + (round.result === "success" ? 1 : 0),
    }));
  }, [round]);

  const handleSmite = useCallback(() => {
    setRound((previous) => {
      if (previous.state !== "active" || previous.smiteUsed) {
        return previous;
      }

      return {
        ...previous,
        smiteUsed: true,
        state: "ended",
        result: evaluateSmite(previous.currentHp, previous.smite.damage),
      };
    });
  }, []);

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      const pressed = event.key.toUpperCase();
      if (pressed === settings.smiteKey) {
        event.preventDefault();
        handleSmite();
      }
    };

    window.addEventListener("keydown", listener);
    return () => {
      window.removeEventListener("keydown", listener);
    };
  }, [handleSmite, settings.smiteKey]);

  const beginNextRound = useCallback(() => {
    setRound(createRound());
  }, []);

  const onSmiteKeyChange = useCallback((key: SmiteKey) => {
    setSettings((previous) => ({
      ...previous,
      smiteKey: key,
    }));
  }, []);

  const onDifficultyChange = useCallback(
    (difficulty: Settings["difficulty"]) => {
      setSettings((previous) => ({
        ...previous,
        difficulty,
      }));
    },
    [],
  );

  const onResetStats = useCallback(() => {
    setStats(DEFAULT_STATS);
    localStorage.removeItem(STATS_KEY);
  }, []);

  const roundActive = round.state === "active";

  const statusText = useMemo(() => {
    if (round.state === "active") {
      return `Press ${settings.smiteKey} or click Smite`;
    }

    if (round.result === "success") {
      return "Secured objective";
    }

    if (round.result === "too-early") {
      return "Smited too early";
    }

    return "Smite was too late";
  }, [round.result, round.state, settings.smiteKey]);

  return (
    <div className="min-h-screen bg-[#060912] text-[#f5eacb]">
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 px-4 py-5 lg:px-8 lg:py-8">
        <header className="rounded-2xl border border-[#4a3f2b] bg-[#0c111d]/90 p-4 lg:p-5">
          <p className="text-xs uppercase tracking-[0.25em] text-[#b9ae8a]">
            League of Legends Smite Trainer
          </p>
          <div className="mt-2 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h1 className="font-serif text-3xl text-[#f3e7c2] lg:text-4xl">
              Baron and Dragon Secure Practice
            </h1>
            <p className="rounded-lg border border-[#4e4634] bg-[#151c2a] px-3 py-1 text-sm text-[#dacc9f]">
              {statusText}
            </p>
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <ObjectiveArena
            objective={round.objective}
            objectiveName={round.objectiveName}
            currentHp={round.currentHp}
            maxHp={round.maxHp}
            smiteDamage={round.smite.damage}
          />

          <div className="flex flex-col gap-5">
            <SettingsPanel
              settings={settings}
              onSmiteKeyChange={onSmiteKeyChange}
              onDifficultyChange={onDifficultyChange}
            />
            <StatsPanel stats={stats} onResetStats={onResetStats} />
          </div>
        </section>

        <div className="mt-auto">
          <SmiteHud
            smite={round.smite}
            smiteKey={settings.smiteKey}
            currentHp={round.currentHp}
            maxHp={round.maxHp}
            onSmite={handleSmite}
            disabled={!roundActive}
            roundActive={roundActive}
          />
        </div>
      </main>

      <ResultModal
        isOpen={!roundActive}
        result={round.result}
        onNextRound={beginNextRound}
      />
    </div>
  );
}

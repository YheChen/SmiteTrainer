import { Difficulty, Settings, SmiteKey } from "@/lib/types";

interface SettingsPanelProps {
  settings: Settings;
  onSmiteKeyChange: (key: SmiteKey) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

export function SettingsPanel({
  settings,
  onSmiteKeyChange,
  onDifficultyChange,
}: SettingsPanelProps) {
  return (
    <section className="rounded-2xl border border-[#3f3828] bg-[#0f121b]/95 p-4">
      <h3 className="mb-3 font-serif text-xl text-[#e8d9aa]">Settings</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-[#c6b98f]">
          Smite Key
          <select
            value={settings.smiteKey}
            onChange={(event) =>
              onSmiteKeyChange(event.target.value as SmiteKey)
            }
            className="mt-1 w-full rounded-lg border border-[#6e6243] bg-[#191f2e] px-3 py-2 text-[#f7efcf]"
          >
            <option value="D">D</option>
            <option value="F">F</option>
          </select>
        </label>

        <label className="text-sm text-[#c6b98f]">
          Difficulty
          <select
            value={settings.difficulty}
            onChange={(event) =>
              onDifficultyChange(event.target.value as Difficulty)
            }
            className="mt-1 w-full rounded-lg border border-[#6e6243] bg-[#191f2e] px-3 py-2 text-[#f7efcf]"
          >
            <option value="easy">Easy</option>
            <option value="normal">Normal</option>
            <option value="hard">Hard</option>
          </select>
        </label>
      </div>
    </section>
  );
}

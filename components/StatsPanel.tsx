import { calculateSuccessRate } from "@/lib/game";
import { Stats } from "@/lib/types";

interface StatsPanelProps {
  stats: Stats;
  onResetStats: () => void;
}

export function StatsPanel({ stats, onResetStats }: StatsPanelProps) {
  const successRate = calculateSuccessRate(stats);

  return (
    <section className="rounded-2xl border border-[#3f3828] bg-[#0f121b]/95 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-xl text-[#e8d9aa]">Stats</h3>
        <button
          type="button"
          onClick={onResetStats}
          className="rounded-md border border-[#786747] px-3 py-1 text-xs text-[#f6eac8] transition hover:bg-[#2d3444]"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg border border-[#4c422f] bg-[#171d2b] p-2">
          <p className="text-xs text-[#a99f7d]">Rounds</p>
          <p className="font-mono text-lg text-[#f8ecce]">
            {stats.totalRounds}
          </p>
        </div>
        <div className="rounded-lg border border-[#4c422f] bg-[#171d2b] p-2">
          <p className="text-xs text-[#a99f7d]">Secures</p>
          <p className="font-mono text-lg text-[#f8ecce]">
            {stats.successfulSecures}
          </p>
        </div>
        <div className="rounded-lg border border-[#4c422f] bg-[#171d2b] p-2">
          <p className="text-xs text-[#a99f7d]">Rate</p>
          <p className="font-mono text-lg text-[#f8ecce]">
            {successRate.toFixed(1)}%
          </p>
        </div>
      </div>
    </section>
  );
}

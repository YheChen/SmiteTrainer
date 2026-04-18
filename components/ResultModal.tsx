import { RoundResult } from "@/lib/types";

interface ResultModalProps {
  isOpen: boolean;
  result: RoundResult | null;
  onNextRound: () => void;
}

const RESULT_STYLE: Record<
  RoundResult,
  { title: string; color: string; tone: string }
> = {
  success: {
    title: "Secured",
    color: "text-emerald-300 border-emerald-400/50 bg-emerald-500/20",
    tone: "Perfect timing. Objective secured.",
  },
  "too-early": {
    title: "Too Early",
    color: "text-amber-200 border-amber-300/50 bg-amber-400/15",
    tone: "Smite was cast above execute threshold.",
  },
  "too-late": {
    title: "Too Late",
    color: "text-rose-200 border-rose-300/50 bg-rose-400/15",
    tone: "Objective fell before smite was used.",
  },
};

export function ResultModal({ isOpen, result, onNextRound }: ResultModalProps) {
  if (!isOpen || !result) {
    return null;
  }

  const style = RESULT_STYLE[result];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
      <div className="modal-pop w-full max-w-md rounded-2xl border border-[#7b6a3f] bg-[#101522] p-6 text-center shadow-[0_16px_80px_rgba(0,0,0,0.6)]">
        <h2
          className={`mb-3 rounded-lg border px-4 py-2 text-3xl font-bold ${style.color}`}
        >
          {style.title}
        </h2>
        <p className="mb-6 text-[#d7caa2]">{style.tone}</p>
        <button
          type="button"
          onClick={onNextRound}
          className="w-full rounded-xl border border-[#b99f63] bg-gradient-to-r from-[#6a552c] to-[#a87f3a] px-4 py-3 font-semibold text-[#fdf5de] transition hover:brightness-110"
        >
          Next Round
        </button>
      </div>
    </div>
  );
}

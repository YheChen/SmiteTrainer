import Image from "next/image";
import { useState } from "react";
import { ObjectiveType } from "@/lib/types";
import { formatHp } from "@/lib/game";

interface ObjectiveArenaProps {
  objective: ObjectiveType;
  objectiveName: string;
  currentHp: number;
  maxHp: number;
  smiteDamage: number;
}

const OBJECTIVE_THEME: Record<
  ObjectiveType,
  { ring: string; glow: string; accent: string }
> = {
  baron: {
    ring: "from-fuchsia-400/45 to-violet-200/30",
    glow: "shadow-[0_0_55px_rgba(190,24,93,0.45)]",
    accent: "text-fuchsia-300",
  },
  dragon: {
    ring: "from-amber-300/45 to-red-300/30",
    glow: "shadow-[0_0_55px_rgba(251,146,60,0.4)]",
    accent: "text-amber-300",
  },
};

export function ObjectiveArena({
  objective,
  objectiveName,
  currentHp,
  maxHp,
  smiteDamage,
}: ObjectiveArenaProps) {
  const [imageErrored, setImageErrored] = useState(false);
  const hpPercent = maxHp > 0 ? Math.max((currentHp / maxHp) * 100, 0) : 0;
  const inExecuteRange = currentHp <= smiteDamage;
  const theme = OBJECTIVE_THEME[objective];
  const objectiveImageSrc =
    objective === "baron" ? "/images/baron.png" : "/images/dragon.png";
  const fallbackSrc =
    objective === "baron"
      ? "/images/baron-placeholder.svg"
      : "/images/dragon-placeholder.svg";

  return (
    <section className="w-full rounded-2xl border border-[#3a3224] bg-[#0f131d]/95 p-6 lg:p-10">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl tracking-wide text-[#e7d9a6] lg:text-4xl">
          {objectiveName}
        </h1>
        <div
          className={`rounded-full border px-4 py-1 text-sm font-semibold tracking-wide ${
            inExecuteRange
              ? "border-emerald-300/45 bg-emerald-500/20 text-emerald-200"
              : "border-[#4e4634] bg-[#181f2d] text-[#d2c9a9]"
          }`}
        >
          {inExecuteRange ? "EXECUTE RANGE" : "CONTESTING"}
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="mb-3 flex items-end justify-between gap-3">
            <p className="text-sm uppercase tracking-[0.2em] text-[#968964]">
              Objective HP
            </p>
            <p className={`font-mono text-2xl font-bold ${theme.accent}`}>
              {formatHp(currentHp)}
            </p>
          </div>

          <div className="relative h-8 overflow-hidden rounded-full border border-[#5f4f2d] bg-[#141a26]">
            <div
              className="absolute inset-y-0 left-0 hp-transition rounded-full bg-gradient-to-r from-[#4de2a0] via-[#d6c15a] to-[#f97316]"
              style={{ width: `${hpPercent}%` }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:20px_20px]" />
          </div>

          <div className="mt-3 flex justify-between text-xs tracking-wide text-[#a89d79]">
            <span>0</span>
            <span>{formatHp(maxHp)} MAX</span>
          </div>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-[320px] items-center justify-center">
          <div
            className={`absolute inset-3 rounded-full border border-[#8f7a4a]/55 bg-gradient-to-br ${theme.ring} ${theme.glow}`}
          />
          <div className="relative z-10 flex h-[82%] w-[82%] items-center justify-center rounded-full border border-[#a9925a]/55 bg-[#111625]/95">
            <div className="relative h-[90%] w-[90%]">
              <Image
                src={imageErrored ? fallbackSrc : objectiveImageSrc}
                alt={objectiveName}
                fill
                className="object-contain objective-float"
                sizes="(max-width: 1024px) 250px, 280px"
                onError={() => setImageErrored(true)}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

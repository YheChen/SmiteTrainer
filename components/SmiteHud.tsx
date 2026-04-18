import Image from "next/image";
import { useMemo, useState } from "react";
import { SmiteKey, SmiteOption } from "@/lib/types";

interface SmiteIconProps {
  damage: number;
}

function SmiteIcon({ damage }: SmiteIconProps) {
  const smiteSources = useMemo(() => {
    const tierFile = `/images/smite-${damage}.png`;
    return [tierFile, "/images/smite.png", "/images/smite-placeholder.svg"];
  }, [damage]);

  const [smiteSourceIndex, setSmiteSourceIndex] = useState(0);

  return (
    <Image
      src={smiteSources[Math.min(smiteSourceIndex, smiteSources.length - 1)]}
      alt="Smite spell icon"
      fill
      className="rounded-[4px] object-cover"
      sizes="40px"
      onError={() =>
        setSmiteSourceIndex((previous) =>
          Math.min(previous + 1, smiteSources.length - 1),
        )
      }
      priority
    />
  );
}

interface SmiteHudProps {
  smite: SmiteOption;
  smiteKey: SmiteKey;
  currentHp: number;
  maxHp: number;
  onSmite: () => void;
  disabled: boolean;
  roundActive: boolean;
}

export function SmiteHud({
  smite,
  smiteKey,
  currentHp,
  maxHp,
  onSmite,
  disabled,
  roundActive,
}: SmiteHudProps) {
  const [hudBaseErrored, setHudBaseErrored] = useState(false);
  const [portraitErrored, setPortraitErrored] = useState(false);
  const [flashErrored, setFlashErrored] = useState(false);

  const hpPercent = maxHp > 0 ? Math.max((currentHp / maxHp) * 100, 0) : 0;

  return (
    <section className="league-livehud w-full">
      {!hudBaseErrored && (
        <div className="pointer-events-none absolute inset-0 z-0 opacity-95">
          <Image
            src="/images/hud-base.png"
            alt="HUD frame"
            fill
            className="object-cover"
            sizes="100vw"
            onError={() => setHudBaseErrored(true)}
            priority
          />
        </div>
      )}

      <div className="league-livehud-top">
        <div className="league-player-panel">
          <div className="league-portrait-ring">
            {!portraitErrored ? (
              <Image
                src="/images/hud-portrait.png"
                alt="Champion portrait"
                fill
                className="rounded-full object-cover"
                sizes="64px"
                onError={() => setPortraitErrored(true)}
              />
            ) : (
              <div className="league-portrait-core">ST</div>
            )}
            <div className="league-level-badge">18</div>
          </div>

          <div className="league-stat-lines" aria-hidden="true">
            <div className="league-stat-line" />
            <div className="league-stat-line" />
            <div className="league-stat-line" />
          </div>
        </div>

        <div className="league-center-panel">
          <div className="league-abilities-row">
            <div className="league-ability-slot league-ability-slot-on">Q</div>
            <div className="league-ability-slot league-ability-slot-on">W</div>
            <div className="league-ability-slot league-ability-slot-on">E</div>
            <div className="league-ability-slot league-ability-slot-on">R</div>

            <button
              type="button"
              className="league-summoner-slot"
              onClick={onSmite}
              disabled={disabled}
              aria-label={`Cast Smite on ${smiteKey}`}
            >
              <SmiteIcon key={smite.damage} damage={smite.damage} />
              <span className="league-summoner-key">{smiteKey}</span>
            </button>

            <div
              className="league-summoner-slot league-summoner-slot-passive"
              aria-hidden="true"
            >
              {!flashErrored ? (
                <Image
                  src="/images/flash.png"
                  alt="Flash spell icon"
                  fill
                  className="rounded-[4px] object-cover"
                  sizes="40px"
                  onError={() => setFlashErrored(true)}
                />
              ) : (
                <span className="league-summoner-placeholder">Flash</span>
              )}
              <span className="league-summoner-key">F</span>
            </div>
          </div>

          <div className="league-hp-plate">
            <div className="league-hp-bar-wrap">
              <div
                className="league-hp-bar-fill"
                style={{ width: `${hpPercent}%` }}
              />
            </div>
            <p className="league-hp-text">
              Objective HP: {currentHp.toLocaleString()} /{" "}
              {maxHp.toLocaleString()}
            </p>
          </div>

          <div className="league-smite-meta">
            <span>{smite.label}</span>
            <span>{smite.damage} dmg</span>
            <span>{roundActive ? "READY" : "USED"}</span>
          </div>
        </div>

        <div className="league-items-panel" aria-hidden="true">
          <div className="league-items-grid">
            <div className="league-item-slot" />
            <div className="league-item-slot" />
            <div className="league-item-slot" />
            <div className="league-item-slot" />
            <div className="league-item-slot" />
            <div className="league-item-slot" />
          </div>
          <div className="league-gold-readout">8,661</div>
        </div>
      </div>

      <div className="league-livehud-bottom">
        <button
          type="button"
          onClick={onSmite}
          disabled={disabled}
          className="league-cast-btn"
        >
          {roundActive ? `Cast Smite (${smiteKey})` : "Round Ended"}
        </button>
        <span className="league-livehud-note">
          Replace /public/images/smite.png with your licensed icon.
        </span>
      </div>
    </section>
  );
}

"use client";

import { ShieldAlert, AlertTriangle, Swords, Flame, Sparkles } from "lucide-react";

export type Milestone = {
  bars: number | string;
  id: string;
  name: { es: string; en: string };
  type: "wipe" | "important" | "rumble" | "normal";
  icon: "skull" | "alert" | "swords" | "flame";
  desc: { es: string; en: string };
};

const gate1Milestones: Milestone[] = [
  {
    bars: "270x",
    id: "g1-mechanic-coffins-270",
    name: { es: "Ataúdes", en: "Coffins" },
    type: "important",
    icon: "alert",
    desc: { es: "Stagger a ataúdes y dirigir líneas", en: "Stagger coffins and aim beams" },
  },
  {
    bars: "240x",
    id: "g1-mechanic-coffin-counter-guard-240",
    name: { es: "Counter & just guard", en: "Counter & just guard" },
    type: "important",
    icon: "alert",
    desc: { es: "Charcos, just guard y 4 ataúdes", en: "Puddles, just guard & 4 coffins" },
  },
  {
    bars: "190x",
    id: "g1-mechanic-dps-check-190",
    name: { es: "DPS check", en: "DPS check" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Rayos A/B/C", en: "Beams A/B/C" },
  },
  {
    bars: "115x",
    id: "g1-mechanic-just-guards-115",
    name: { es: "Secuencia de just guards", en: "Sequence of just guards" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Líneas moradas y JG ataúd/Belgardin", en: "Purple lines & JG coffin/Belgardin" },
  },
  {
    bars: "75x",
    id: "g1-mechanic-stagger-check-75",
    name: { es: "Stagger check", en: "Stagger check" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Stagger simultáneo a los 3 clones", en: "Simultaneous stagger to the 3 clones" },
  },
  {
    bars: "<75x",
    id: "g1-pattern-stagger-post-75",
    name: { es: "Post 75 & Rumble", en: "Post 75 & Rumble" },
    type: "rumble",
    icon: "flame",
    desc: { es: "Staggers recurrentes y DPS potenciado", en: "Recurring staggers & boosted DPS" },
  },
];

const gate2Milestones: Milestone[] = [
  {
    bars: "360x",
    id: "g2-mechanic-dps-check-360-clones",
    name: { es: "4 clones DPS check", en: "4 clones DPS check" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Dividir grupo para DPS check, counters y just guards", en: "Split party for DPS check, counters & Just Guards" },
  },
  {
    bars: "320x",
    id: "g2-mechanic-dps-check-320",
    name: { es: "DPS check & DR mobs", en: "DPS check & DR mobs" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Acaba con los mobs y haz el DPS check", en: "Kill mobs and do the DPS Check" },
  },
  {
    bars: "280x",
    id: "g2-mechanic-red-zone-dps-check-280",
    name: { es: "Red zone DPS check", en: "Red zone DPS check" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Secuencia 3x Just Guard + Counter", en: "3x Just Guard + Counter sequence" },
  },
  {
    bars: "200x",
    id: "g2-mechanic-stagger-200",
    name: { es: "Stagger check", en: "Platform Stagger" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Evitar grab lateral, rayos y líneas", en: "Dodge side grab, beams & lines" },
  },
  {
    bars: "100x",
    id: "g2-mechanic-landing-stagger-100",
    name: { es: "Landing stagger", en: "Landing stagger" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Charcos y tirachinas", en: "Puddles & slingshot" },
  },
  {
    bars: "<100x",
    id: "g2-rumble-just-guard-left-right",
    name: { es: "Rumble & Post-100", en: "Rumble & Post-100" },
    type: "rumble",
    icon: "flame",
    desc: { es: "Just Guard tentáculo tras DPS check", en: "Tentacle Just Guard after DPS check" },
  },
];

const milestonesByGate: Record<1 | 2, Milestone[]> = {
  1: gate1Milestones,
  2: gate2Milestones,
};

type BossHpTimelineProps = {
  gateNumber?: 1 | 2;
  language: "es" | "en";
  onSelectMilestone?: (id: string) => void;
};

export default function BossHpTimeline({
  gateNumber = 1,
  language,
  onSelectMilestone,
}: BossHpTimelineProps) {
  const isEn = language === "en";
  const milestones = milestonesByGate[gateNumber] || milestonesByGate[1];

  const hasWipe = milestones.some((m) => m.type === "wipe");
  const hasImportant = milestones.some((m) => m.type === "important");
  const hasRumble = milestones.some((m) => m.type === "rumble");

  const handleNodeClick = (id: string) => {
    if (onSelectMilestone) {
      onSelectMilestone(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        if (el.tagName.toLowerCase() === "details") {
          (el as HTMLDetailsElement).open = true;
        }
      }
    }
  };

  return (
    <div className="hp-timeline-wrapper">
      <div className="hp-timeline-header">
        <div className="hp-timeline-title">
          <span className="hp-timeline-badge">
            {gateNumber === 2
              ? isEn
                ? "BOSS HP BAR TIMELINE"
                : "LÍNEA TEMPORAL DE BARRAS DE VIDA"
              : isEn
                ? "BOSS HP BAR TIMELINE"
                : "LÍNEA TEMPORAL DE BARRAS DE VIDA"}
          </span>
          <h3>
            {isEn
              ? "Major mechanic thresholds"
              : "Mecánicas clave por barras de vida"}
          </h3>
        </div>
        <div className="hp-timeline-legend">
          {hasWipe && (
            <span className="legend-item legend-wipe">
              <span className="legend-dot" />
              {isEn ? "Wipe check" : "Riesgo wipe"}
            </span>
          )}
          {hasImportant && (
            <span className="legend-item legend-important">
              <span className="legend-dot" />
              {isEn ? "High priority" : "Alta prioridad"}
            </span>
          )}
          {hasRumble && (
            <span className="legend-item legend-rumble">
              <span className="legend-dot" />
              {isEn ? "Rumble phase" : "Fase rumble"}
            </span>
          )}
        </div>
      </div>

      <div className="hp-timeline-track-container">
        {/* Progress track bar */}
        <div className="hp-timeline-bar">
          <div
            className="hp-timeline-bar-fill"
            style={
              gateNumber === 2
                ? {
                  background:
                    "linear-gradient(90deg, #f43f5e 0%, #f43f5e 75%, #a855f7 100%)",
                }
                : undefined
            }
          />
        </div>

        {/* Milestone nodes */}
        <div className="hp-timeline-nodes">
          {milestones.map((m) => {
            const isWipe = m.type === "wipe";
            const isImportant = m.type === "important";
            const isRumble = m.type === "rumble";

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleNodeClick(m.id)}
                className={`hp-node hp-node-${m.type}`}
                aria-label={`${m.bars} - ${m.name[language]}`}
              >
                <div className="hp-node-pill">
                  <span className="hp-node-bars">{m.bars}</span>
                  {isWipe && <ShieldAlert size={12} className="hp-node-icon" />}
                  {isImportant && <AlertTriangle size={12} className="hp-node-icon" />}
                  {isRumble && <Flame size={12} className="hp-node-icon" />}
                  {!isWipe && !isImportant && !isRumble && (
                    <Swords size={12} className="hp-node-icon" />
                  )}
                </div>

                <div className="hp-node-dot" />

                <div className="hp-node-content">
                  <span className="hp-node-name">{m.name[language]}</span>
                  <span className="hp-node-desc">{m.desc[language]}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

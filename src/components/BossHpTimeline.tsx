"use client";

import { ShieldAlert, AlertTriangle, Swords, Flame, Sparkles } from "lucide-react";

type Milestone = {
  bars: number | string;
  id: string;
  name: { es: string; en: string };
  type: "wipe" | "important" | "rumble" | "normal";
  icon: "skull" | "alert" | "swords" | "flame";
  desc: { es: string; en: string };
};

const milestones: Milestone[] = [
  {
    bars: "270x",
    id: "g1-mechanic-270-coffins",
    name: { es: "Ataúdes & Stagger", en: "Coffins & Stagger" },
    type: "important",
    icon: "alert",
    desc: { es: "Stagger a ataúdes y dirigir líneas", en: "Stagger coffins and aim beams" },
  },
  {
    bars: "240x",
    id: "g1-mechanic-240-coffin-counter-guard",
    name: { es: "Counter & Just Guard", en: "Counter & Just Guard" },
    type: "important",
    icon: "alert",
    desc: { es: "Charcos, Just Guard y 4 ataúdes", en: "Puddles, Just Guard & 4 coffins" },
  },
  {
    bars: "190x",
    id: "g1-mechanic-190-dps-check",
    name: { es: "DPS Check", en: "DPS Check" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Riesgo de wipe · Rayos A/B/C", en: "Wipe risk · Beams A/B/C" },
  },
  {
    bars: "115x",
    id: "just-guards-115",
    name: { es: "Secuencia Just Guards", en: "Just Guards Chain" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Líneas moradas y JG ataúd/Belgardin", en: "Purple lines & JG coffin/Belgardin" },
  },
  {
    bars: "75x",
    id: "stagger-check-75",
    name: { es: "Stagger 3 Clones", en: "3 Clones Stagger" },
    type: "wipe",
    icon: "skull",
    desc: { es: "Triángulo invertido simultáneo", en: "Simultaneous inverted triangle" },
  },
  {
    bars: "<75x",
    id: "stagger-post-75",
    name: { es: "Post 75 & Rumble", en: "Post 75 & Rumble" },
    type: "rumble",
    icon: "flame",
    desc: { es: "Staggers recurrentes y DPS potenciado", en: "Recurring staggers & boosted DPS" },
  },
];

type BossHpTimelineProps = {
  language: "es" | "en";
  onSelectMilestone?: (id: string) => void;
};

export default function BossHpTimeline({ language, onSelectMilestone }: BossHpTimelineProps) {
  const isEn = language === "en";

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
            <Sparkles size={13} />
            {isEn ? "BOSS HP BAR FLOW" : "LÍNEA TEMPORAL DE BARRAS DE VIDA"}
          </span>
          <h3>{isEn ? "Major Mechanic Thresholds" : "Mecánicas clave por barras de vida"}</h3>
        </div>
        <div className="hp-timeline-legend">
          <span className="legend-item legend-wipe">
            <span className="legend-dot" />
            {isEn ? "Wipe Check" : "Riesgo Wipe"}
          </span>
          <span className="legend-item legend-important">
            <span className="legend-dot" />
            {isEn ? "High Priority" : "Alta Prioridad"}
          </span>
          <span className="legend-item legend-rumble">
            <span className="legend-dot" />
            {isEn ? "Special Phase" : "Fase Rumble"}
          </span>
        </div>
      </div>

      <div className="hp-timeline-track-container">
        {/* Progress track bar */}
        <div className="hp-timeline-bar">
          <div className="hp-timeline-bar-fill" />
        </div>

        {/* Milestone nodes */}
        <div className="hp-timeline-nodes">
          {milestones.map((m, index) => {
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
                  {!isWipe && !isImportant && !isRumble && <Swords size={12} className="hp-node-icon" />}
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

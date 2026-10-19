"use client";

import { useState, useEffect } from "react";
import {
  AlertTriangle,
  ShieldAlert,
  ChevronDown,
  Eye,
  ListOrdered,
  Lightbulb,
  Copy,
  Check,
  Maximize2,
  X,
  Play,
  Swords,
} from "lucide-react";
import type { GuideEntryData } from "@/content/gates";
import YouTubeClipPlayer from "@/components/YouTubeClipPlayer";

type GuideEntryProps = {
  entry: GuideEntryData;
  language: "es" | "en";
  type?: "mechanic" | "pattern" | "rumble" | "special-pattern";
  isOpen?: boolean;
  onToggle?: (open: boolean) => void;
};

const RAW_TACTICAL_TERMS = [
  "JUST GUARD",
  "JUST GUARDS",
  "COOP COUNTER",
  "COUNTER",
  "COUNTERS",
  "STAGGER",
  "SPACE BAR",
  "BACK SAFE",
  "DPS CHECK",
  "SAFE SPOT",
  "ONE-SHOT",
  "WIPE",
  "STUN",
  "MEDUSA",
  "GRAB",
  "agarrará",
  "agarrarte",
  "agarrar",
  "agarre",
];

// Sort terms by descending length so longer terms match before their prefixes
const SORTED_TACTICAL_TERMS = [...new Set(RAW_TACTICAL_TERMS)].sort((a, b) => b.length - a.length);

// Unicode-aware word boundaries using lookbehind and lookahead
const TACTICAL_REGEX = new RegExp(
  `(?<![\\p{L}\\p{N}])(${SORTED_TACTICAL_TERMS.join("|")})(?![\\p{L}\\p{N}])`,
  "giu"
);

const TACTICAL_TERMS_SET = new Set(RAW_TACTICAL_TERMS.map((t) => t.toLowerCase()));

export default function GuideEntry({
  entry,
  language,
  type,
  isOpen,
  onToggle,
}: GuideEntryProps) {
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(isOpen ?? false);

  useEffect(() => {
    if (isOpen !== undefined) {
      setIsDetailsOpen(isOpen);
    }
  }, [isOpen]);

  const text = (value: { es: string; en: string }) => value[language];
  const severity = entry.severity ?? "normal";
  const isEn = language === "en";

  const severityLabel =
    severity === "wipe"
      ? isEn
        ? "Wipe risk"
        : "Riesgo de wipe"
      : severity === "important"
        ? isEn
          ? "Important"
          : "Importante"
        : isEn
          ? "Normal"
          : "Normal";

  const kindLabel =
    type === "mechanic"
      ? isEn
        ? "MECHANIC"
        : "MECÁNICA"
      : type === "rumble"
        ? "RUMBLE"
        : type === "special-pattern"
          ? isEn
            ? "SPECIAL PATTERN"
            : "PATRÓN ESPECIAL"
          : isEn
            ? "PATTERN"
            : "PATRÓN";

  const copyDirectLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const url = `${window.location.origin}${window.location.pathname}#${entry.id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const videoTitle = `${text(entry.title)} - ${isEn ? "Explanatory video" : "Vídeo explicativo"
    }`;

  const formatTimestamp = (seconds?: number) => {
    if (seconds === undefined) return "";
    const totalSecs = Math.floor(seconds);
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Helper to highlight tactical terms in instructions
  const highlightTacticalTerms = (instructionText: string) => {
    const parts = instructionText.split(TACTICAL_REGEX);

    return parts.map((part, i) => {
      const isTerm = TACTICAL_TERMS_SET.has(part.toLowerCase());
      if (isTerm) {
        return (
          <span key={i} className="tactical-keyword">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <>
      <details
        id={entry.id}
        open={isOpen}
        onToggle={(e) => {
          const open = (e.target as HTMLDetailsElement).open;
          setIsDetailsOpen(open);
          if (onToggle) {
            onToggle(open);
          }
        }}
        className={`guide-card guide-card-${severity} guide-card-type-${type}`}
      >
        <summary className="guide-card-summary">
          <div className="guide-card-summary-left">
            <div className="guide-card-tags">
              {/* HP Bar Milestone pill if available */}
              {entry.hpBar && (
                <span className="hp-milestone-tag">
                  {isEn ? `${entry.hpBar} BARS` : `BARRA ${entry.hpBar}`}
                </span>
              )}

              {/* Severity badge */}
              <span className={`guide-severity-badge severity-${severity}`}>
                {severity === "wipe" ? (
                  <ShieldAlert size={13} className="badge-icon icon-wipe" />
                ) : severity === "important" ? (
                  <AlertTriangle size={13} className="badge-icon icon-important" />
                ) : (
                  <Swords size={13} className="badge-icon icon-normal" />
                )}
                {severityLabel}
              </span>

              {/* Kind tag */}
              <span className="guide-kind-tag">
                {kindLabel}
              </span>

              {/* Has Video or Image Indicator */}
              {entry.videoId && (
                <span className="media-indicator" title={isEn ? "Includes video clip" : "Incluye clip de vídeo"}>
                  <Play size={10} />
                  <span>
                    {entry.videoStart !== undefined
                      ? entry.videoEnd !== undefined
                        ? `${formatTimestamp(entry.videoStart)} - ${formatTimestamp(entry.videoEnd)}`
                        : formatTimestamp(entry.videoStart)
                      : "VIDEO"}
                  </span>
                </span>
              )}
            </div>

            <h3 className="guide-card-title">{text(entry.title)}</h3>
          </div>

          <div className="guide-card-summary-right">
            <button
              type="button"
              onClick={copyDirectLink}
              className="copy-link-btn"
              title={isEn ? "Copy direct link" : "Copiar enlace directo"}
              aria-label={isEn ? "Copy link to this mechanic" : "Copiar enlace a esta mecánica"}
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span className="copy-link-tooltip">
                {copied ? (isEn ? "Copied!" : "¡Copiado!") : (isEn ? "Copy link" : "Copiar link")}
              </span>
            </button>

            <span className="guide-chevron-box">
              <ChevronDown className="guide-chevron-icon" size={18} aria-hidden="true" />
            </span>
          </div>
        </summary>

        <div className="guide-card-body">
          {/* Summary */}
          <div className="guide-lead-summary">
            <p>{text(entry.summary)}</p>
          </div>

          {/* Recognition / Telegraph */}
          {entry.recognition && (
            <div className="guide-block block-recognition">
              <div className="block-header">
                <span className="block-icon">
                  <Eye size={15} />
                </span>
                <h4>{isEn ? "How to Recognize It (Telegraph)" : "Cómo identificarlo (Indicadores visuales)"}</h4>
              </div>
              <p className="block-text">{text(entry.recognition)}</p>
            </div>
          )}

          {/* Action Instructions */}
          {entry.instructions && entry.instructions.length > 0 && (
            <div className="guide-block block-instructions">
              <div className="block-header">
                <span className="block-icon">
                  <ListOrdered size={15} />
                </span>
                <h4>{isEn ? "Execution steps (What to do)" : "Pasos a seguir (Cómo resolverlo)"}</h4>
              </div>
              <ol className="steps-list">
                {entry.instructions.map((step, index) => (
                  <li key={`${entry.id}-step-${index}`} className="step-item">
                    <span className="step-number">{index + 1}</span>
                    <span className="step-text">{highlightTacticalTerms(text(step))}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Reference Image */}
          {entry.image && (
            <div className="guide-block block-image">
              <div className="block-header">
                <span className="block-icon">
                  <Maximize2 size={15} />
                </span>
                <h4>{isEn ? "Reference diagram" : "Diagrama de referencia"}</h4>
              </div>
              <div className="image-preview-wrapper" onClick={() => setLightboxOpen(true)}>
                <img
                  src={entry.image}
                  alt={text(entry.title)}
                  loading="lazy"
                  className="guide-preview-img"
                />
                <div className="image-zoom-overlay">
                  <Maximize2 size={18} />
                  <span>{isEn ? "Click to enlarge" : "Clic para ampliar"}</span>
                </div>
              </div>
            </div>
          )}

          {/* Pro Tips & Warnings */}
          {entry.tips && entry.tips.length > 0 && (
            <div className="guide-block block-tips">
              <div className="block-header">
                <span className="block-icon tip-icon">
                  <Lightbulb size={15} />
                </span>
                <h4>{isEn ? "Tips & warnings" : "Consejos y puntos críticos"}</h4>
              </div>
              <ul className="tips-list">
                {entry.tips.map((tip, index) => (
                  <li key={`${entry.id}-tip-${index}`} className="tip-item">
                    {text(tip)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Video Breakdown */}
          {entry.videoId && (
            <YouTubeClipPlayer
              videoId={entry.videoId}
              videoStart={entry.videoStart}
              videoEnd={entry.videoEnd}
              videoTitle={videoTitle}
              language={language}
              entryId={entry.id}
              isParentOpen={isDetailsOpen}
            />
          )}
        </div>
      </details>

      {/* Image Lightbox Modal */}
      {lightboxOpen && entry.image && (
        <div
          className="image-lightbox-backdrop"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightboxOpen(false)}
              aria-label={isEn ? "Close preview" : "Cerrar previsualización"}
            >
              <X size={20} />
            </button>
            <img src={entry.image} alt={text(entry.title)} className="lightbox-img" />
            <div className="lightbox-caption">
              <strong>{text(entry.title)}</strong> — {isEn ? "Reference image" : "Imagen de referencia"}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
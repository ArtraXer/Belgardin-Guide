"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ShieldAlert,
  ChevronDown,
  Eye,
  ListOrdered,
  Lightbulb,
  ExternalLink,
  Copy,
  Check,
  Maximize2,
  X,
  Play,
  Swords,
  Flame,
  Sparkles,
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

export default function GuideEntry({
  entry,
  language,
  type,
  isOpen,
  onToggle,
}: GuideEntryProps) {
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const text = (value: { es: string; en: string }) => value[language];
  const severity = entry.severity ?? "normal";
  const isEn = language === "en";

  const severityLabel =
    severity === "wipe"
      ? isEn
        ? "Riesgo de wipe"
        : "Riesgo de wipe"
      : severity === "important"
        ? isEn
          ? "Importante"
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
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Helper to highlight tactical terms in instructions
  const highlightTacticalTerms = (instructionText: string) => {
    const terms = [
      "JUST GUARD",
      "JUST GUARDS",
      "COUNTER",
      "COUNTERS",
      "COOP COUNTER",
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
    ];

    const regex = new RegExp(`\\b(${terms.join("|")})\\b`, "gi");
    const parts = instructionText.split(regex);

    return parts.map((part, i) => {
      const isTerm = terms.some((t) => t.toLowerCase() === part.toLowerCase());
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
          if (onToggle) {
            onToggle((e.target as HTMLDetailsElement).open);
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
                {type === "rumble" ? (
                  <Flame size={11} className="mr-1 inline text-orange-400" />
                ) : type === "special-pattern" ? (
                  <Sparkles size={11} className="mr-1 inline text-amber-300" />
                ) : null}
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
                <h4>{isEn ? "Execution Steps (What to do)" : "Pasos a seguir (Cómo resolverlo)"}</h4>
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
                <h4>{isEn ? "Reference Diagram & Arena Layout" : "Diagrama de referencia y posicionamiento"}</h4>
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
                <h4>{isEn ? "Raid Tips & Warnings" : "Consejos y puntos críticos"}</h4>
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
              isParentOpen={isOpen}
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
              <strong>{text(entry.title)}</strong> — {isEn ? "Reference Image" : "Imagen de referencia"}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
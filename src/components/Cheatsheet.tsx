"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Download,
  Maximize2,
  Minimize2,
  X,
  Compass,
  FileText,
  Sparkles,
  ExternalLink,
  Monitor,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

type CheatsheetProps = {
  image: string | null;
  alt: string;
  language: "es" | "en";
  gateNumber?: 1 | 2;
};

export default function Cheatsheet({
  image,
  alt,
  language,
}: CheatsheetProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(false);
  const isEn = language === "en";

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    if (modalOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  if (!image) {
    return (
      <div className="cheatsheet-blueprint-card">
        <div className="blueprint-grid-overlay" />
        <div className="blueprint-badge">
          <Compass size={14} className="blueprint-icon-spin" />
          <span>{isEn ? "TACTICAL CHEATSHEET" : "HOJA TÁCTICA DE REFERENCIA"}</span>
        </div>
        <h3 className="blueprint-title">
          {isEn ? "Cheatsheet in preparation" : "Cheatsheet en preparación"}
        </h3>
        <p className="blueprint-desc">
          {isEn
            ? "Soon: a comprehensive one-page visual cheat sheet for this gate. It will feature all HP bar timestamps with major mechanics and important calls for quick second-monitor reference during the raid."
            : "Próximamente: la hoja visual de resumen en una sola página para esta puerta. Incluirá las marcas de barras de vida con las mecánicas y otras referencias visuales para consultarla cómodamente durante la raid en un segundo monitor."}
        </p>
        <div className="blueprint-tip">
          <FileText size={14} />
          <span>
            {isEn
              ? "Tip: You can use the search bar above or the Boss HP Timeline to quickly check any mechanic in real-time."
              : "Consejo: Puedes utilizar el buscador superior o la barra de HP del boss para consultar cualquier patrón al instante."}
          </span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="cheatsheet-showcase-container">
        {/* Ambient backlight glow */}
        <div className="cheatsheet-ambient-glow" />

        <div className={`cheatsheet-card ${isExpanded ? "is-expanded" : ""}`}>
          {/* Top Control Toolbar */}
          <div className="cheatsheet-toolbar">
            <div className="cheatsheet-toolbar-actions">
              {/* Width toggle: standard poster vs expanded full width */}
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className={`cheatsheet-tool-btn ${isExpanded ? "active" : ""}`}
                title={
                  isExpanded
                    ? isEn
                      ? "Standard width"
                      : "Ancho estándar"
                    : isEn
                      ? "Expand width"
                      : "Ampliar ancho"
                }
              >
                {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                <span className="tool-btn-label">
                  {isExpanded
                    ? isEn
                      ? "Standard view"
                      : "Vista estándar"
                    : isEn
                      ? "Expand"
                      : "Ampliar ancho"}
                </span>
              </button>

              {/* Fullscreen Modal Button */}
              <button
                type="button"
                onClick={() => {
                  setLightboxZoom(false);
                  setModalOpen(true);
                }}
                className="cheatsheet-tool-btn cheatsheet-btn-glow"
                title={isEn ? "Fullscreen view" : "Ver a pantalla completa"}
              >
                <ZoomIn size={14} />
                <span className="tool-btn-label">
                  {isEn ? "Fullscreen" : "Pantalla completa"}
                </span>
              </button>

              {/* Download Button */}
              <a
                href={image}
                download
                className="cheatsheet-tool-btn"
                title={isEn ? "Download HD image" : "Descargar imagen HD"}
              >
                <Download size={14} />
                <span className="tool-btn-label">
                  {isEn ? "Download" : "Descargar"}
                </span>
              </a>

              {/* Open in new tab */}
              <a
                href={image}
                target="_blank"
                rel="noopener noreferrer"
                className="cheatsheet-tool-btn icon-only"
                title={isEn ? "Open in new tab" : "Abrir en nueva pestaña"}
              >
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Interactive Cheatsheet Image Frame */}
          <div
            className="cheatsheet-image-frame"
            onClick={() => {
              setLightboxZoom(false);
              setModalOpen(true);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setModalOpen(true);
            }}
            aria-label={
              isEn
                ? "Open full-size cheat sheet"
                : "Abrir cheatsheet a pantalla completa"
            }
          >
            <Image
              src={image}
              alt={alt}
              width={1600}
              height={2200}
              sizes="(max-width: 760px) 100vw, (max-width: 1200px) 80vw, 900px"
              className="cheatsheet-main-img"
              priority
            />

            <div className="cheatsheet-hover-overlay">
              <div className="cheatsheet-hover-prompt">
                <Maximize2 size={16} />
                <span>
                  {isEn
                    ? "Click to view full size"
                    : "Clic para ver a tamaño completo"}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom helper strip */}
          <div className="cheatsheet-bottom-bar">
            <div className="cheatsheet-bottom-tip">
              <Monitor size={15} className="bottom-tip-icon" />
              <span>
                {isEn
                  ? "Tip: Open full-screen or in a new tab to keep on a secondary monitor during the raid."
                  : "Consejo: Abre la cheatsheet a pantalla completa o en una pestaña nueva para seguir los tiempos en tu segundo monitor."}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {modalOpen && (
        <div
          className="image-lightbox-backdrop"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`lightbox-content cheatsheet-lightbox ${lightboxZoom ? "is-zoomed" : ""
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Controls Header */}
            <div className="lightbox-top-toolbar">
              <div className="lightbox-title-wrap">
                <strong>{alt}</strong>
                <span className="lightbox-hint">
                  {isEn
                    ? "Click image or toggle button to switch zoom mode"
                    : "Haz clic en la imagen o usa el botón para cambiar el zoom"}
                </span>
              </div>

              <div className="lightbox-top-actions">
                <button
                  type="button"
                  onClick={() => setLightboxZoom(!lightboxZoom)}
                  className="lightbox-action-btn"
                  title={
                    lightboxZoom
                      ? isEn
                        ? "Fit to screen"
                        : "Ajustar a pantalla"
                      : isEn
                        ? "Actual size (100%)"
                        : "Tamaño original (100%)"
                  }
                >
                  {lightboxZoom ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
                  <span>
                    {lightboxZoom
                      ? isEn
                        ? "Fit"
                        : "Ajustar"
                      : isEn
                        ? "100%"
                        : "100%"}
                  </span>
                </button>

                <a
                  href={image}
                  download
                  className="lightbox-action-btn"
                  title={isEn ? "Download" : "Descargar"}
                >
                  <Download size={15} />
                  <span>{isEn ? "Download" : "Descargar"}</span>
                </a>

                <a
                  href={image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lightbox-action-btn icon-only"
                  title={isEn ? "New tab" : "Nueva pestaña"}
                >
                  <ExternalLink size={15} />
                </a>

                <button
                  type="button"
                  className="lightbox-close-icon-btn"
                  onClick={() => setModalOpen(false)}
                  aria-label={isEn ? "Close" : "Cerrar"}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Lightbox Image */}
            <div
              className="lightbox-image-scroll"
              onClick={() => setLightboxZoom(!lightboxZoom)}
            >
              <img
                src={image}
                alt={alt}
                className={`lightbox-img cheatsheet-modal-img ${lightboxZoom ? "zoom-actual" : "zoom-fit"
                  }`}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, Maximize2, X, Compass, FileText } from "lucide-react";

type CheatsheetProps = {
  image: string | null;
  alt: string;
  language: "es" | "en";
};

export default function Cheatsheet({ image, alt, language }: CheatsheetProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const isEn = language === "en";

  if (!image) {
    return (
      <div className="cheatsheet-blueprint-card">
        <div className="blueprint-grid-overlay" />
        <div className="blueprint-badge">
          <Compass size={14} className="blueprint-icon-spin" />
          <span>{isEn ? "TACTICAL CHEATSHEET" : "HOJA TÁCTICA DE REFERENCIA"}</span>
        </div>
        <h3 className="blueprint-title">
          {isEn ? "Cheatsheet in Preparation" : "Cheatsheet en preparación"}
        </h3>
        <p className="blueprint-desc">
          {isEn
            ? "A comprehensive one-page visual cheat sheet for this gate is being compiled. It will feature all HP bar timestamps, safe spot orientations, and counter rotations for quick second-monitor reference during the raid."
            : "Estamos preparando la hoja visual de resumen en una sola página para esta puerta. Incluirá las marcas de barras de vida, direcciones de zonas seguras y rotaciones de counters para consultarla cómodamente durante el raid en un segundo monitor."}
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
      <div className="cheatsheet-container">
        <div
          className="cheatsheet-frame"
          onClick={() => setModalOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setModalOpen(true);
          }}
          aria-label={isEn ? "Open full-size cheat sheet" : "Abrir cheatsheet a pantalla completa"}
        >
          <Image
            src={image}
            alt={alt}
            width={1600}
            height={2200}
            sizes="(max-width: 760px) 100vw, 900px"
            className="cheatsheet-img"
          />
          <div className="cheatsheet-hover-prompt">
            <Maximize2 size={20} />
            <span>{isEn ? "Click to open full size" : "Clic para ver a tamaño completo"}</span>
          </div>
        </div>

        <div className="cheatsheet-actions">
          <a className="cheatsheet-download-btn" href={image} download>
            <Download size={16} />
            <span>{isEn ? "Download High-Res Cheatsheet" : "Descargar cheatsheet en alta resolución"}</span>
          </a>
        </div>
      </div>

      {modalOpen && (
        <div
          className="image-lightbox-backdrop"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content cheatsheet-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setModalOpen(false)}
              aria-label={isEn ? "Close" : "Cerrar"}
            >
              <X size={20} />
            </button>
            <img src={image} alt={alt} className="lightbox-img" />
            <div className="lightbox-caption">
              <strong>{alt}</strong>
              <a href={image} download className="lightbox-download-link">
                <Download size={14} />
                <span>{isEn ? "Download" : "Descargar"}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, BookOpen, Crosshair, ShieldAlert } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/components/LanguageProvider";

export default function HomePage() {
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <>
      <section className="hero">
        <Image
          className="hero-image"
          src="/images/boss-original.webp"
          alt="Boss de fantasía frente a una ciudad gótica en ruinas"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-atmosphere" />
        <SiteHeader />
        <div className="container hero-content">
          <div className="hero-pill-badge">
            <span className="hero-badge-pulse" />
            <span>{en ? "LOST ARK · RAID COMPENDIUM" : "LOST ARK · GUÍA DEFINITIVA"}</span>
          </div>

          <h1 className="hero-title">
            {en ? (
              <>
                MASTER THE<span className="hero-title-highlight">ENCOUNTER.</span>
              </>
            ) : (
              <>
                DOMINA EL<span className="hero-title-highlight">ENCUENTRO.</span>
              </>
            )}
          </h1>

          <p className="hero-copy">
            {en
              ? "Mechanics, attack patterns and visual cheat sheets. Everything organized to help your party learn the fight and execute with confidence."
              : "Mecánicas, patrones de ataque y cheatsheets visuales. Todo organizado para que tu grupo aprenda el combate y lo ejecute con confianza."}
          </p>

          <a className="hero-cta-btn" href="#gates">
            <span>{en ? "EXPLORE THE GATES" : "EXPLORAR LAS PUERTAS"}</span>
            <ArrowDown size={15} className="hero-cta-icon" />
          </a>
        </div>
      </section>

      <main>
        <section className="section" id="gates">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">{en ? "CHOOSE YOUR ENCOUNTER" : "ELIGE TU ENCUENTRO"}</div>
                <h2 className="section-title">{en ? "Belgardin · Two gates" : "Belgardin · Dos puertas"}</h2>
              </div>
              <p className="section-subtitle">
                {en
                  ? "Each gate has its own dedicated guide, organized from essential mechanics to regular patterns."
                  : "Cada puerta tiene su propia guía, desde las mecánicas esenciales hasta los patrones habituales."}
              </p>
            </div>

            <div className="gate-grid">
              <Link className="gate-card gate-card-1" href={`/${language}/gates/1`}>
                <Image
                  src="/images/boss-original.webp"
                  alt="Escenario gótico de la puerta 1"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
                <div className="gate-card-overlay" />
                <div className="gate-card-content">
                  <div className="gate-card-header">
                    <span className="gate-number">{en ? "GATE 01" : "PUERTA 01"}</span>
                  </div>
                  <h3>Belgardin</h3>
                  <p>
                    {en
                      ? "Mechanics, patterns, positioning and video breakdowns."
                      : "Mecánicas, patterns, posicionamiento y vídeos explicativos."}
                  </p>
                  <span className="gate-link">
                    {en ? "OPEN THE GUIDE" : "ABRIR LA GUÍA"} <ArrowRight size={15} />
                  </span>
                </div>
              </Link>

              <Link className="gate-card gate-card-2" href={`/${language}/gates/2`}>
                <Image
                  src="/images/gate-2.webp"
                  alt="Castillo oscuro bajo una tormenta violeta, puerta 2"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
                <div className="gate-card-overlay" />
                <div className="gate-card-content">
                  <div className="gate-card-header">
                    <span className="gate-number">{en ? "GATE 02" : "PUERTA 02"}</span>
                  </div>
                  <h3>Phetus an Kragma</h3>
                  <p>
                    {en
                      ? "A separate reference for the second phase of the raid."
                      : "Una referencia independiente para la segunda parte de la raid."}
                  </p>
                  <span className="gate-link">
                    {en ? "OPEN THE GUIDE" : "ABRIR LA GUÍA"} <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </div>

            <div className="info-strip">
              <article className="info-tile">
                <div className="info-tile-icon-box">
                  <ShieldAlert size={20} />
                </div>
                <div className="info-tile-text">
                  <strong>{en ? "Mechanics first" : "Mecánicas primero"}</strong>
                  <p>{en ? "Clear steps, wipe conditions and key warnings." : "Pasos claros, condiciones de wipe y avisos importantes."}</p>
                </div>
              </article>

              <article className="info-tile">
                <div className="info-tile-icon-box">
                  <Crosshair size={20} />
                </div>
                <div className="info-tile-text">
                  <strong>{en ? "Patterns explained" : "Patterns explicados"}</strong>
                  <p>{en ? "Recognize telegraphs, safe zones and dodges." : "Reconoce indicadores, zonas seguras y esquivas."}</p>
                </div>
              </article>

              <article className="info-tile">
                <div className="info-tile-icon-box">
                  <BookOpen size={20} />
                </div>
                <div className="info-tile-text">
                  <strong>{en ? "Quick reference" : "Consulta rápida"}</strong>
                  <p>{en ? "Cheat sheets and clips for a last-minute review." : "Cheatsheets y vídeos para repasar antes del combate."}</p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <span className="footer-dot" />
            <span>Belgardin Guide · LOST ARK</span>
          </div>
          <span className="footer-credits">
            {en ? "ArtraXer guide · Unofficial fan project" : "Guía de ArtraXer · Proyecto de fans no oficial"}
          </span>
          <span className="footer-attribution">
            {en ? (
              <>Video clips from{" "}
                <a href="https://www.youtube.com/@memorizer92" target="_blank" rel="noopener noreferrer">
                  Memorizer
                </a>
                {" "}— mention for the reference footage.
              </>
            ) : (
              <>Clips del vídeo de{" "}
                <a href="https://www.youtube.com/@memorizer92" target="_blank" rel="noopener noreferrer">
                  Memorizer
                </a>
                {" "}— mención por el material de referencia.
              </>
            )}
          </span>
        </div>
      </footer>
    </>
  );
}


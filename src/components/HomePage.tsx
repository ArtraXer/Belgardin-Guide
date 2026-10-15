"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, BookOpen, Crosshair, Languages, ShieldAlert } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/components/LanguageProvider";

export default function HomePage() {
    const { language } = useLanguage(); const en = language === "en";
    return <>
        <section className="hero">
            <Image className="hero-image" src="/images/boss-original.webp" alt="Boss de fantasía frente a una ciudad gótica en ruinas" fill priority sizes="100vw" />
            <SiteHeader />
            <div className="container hero-content">
                <div className="eyebrow">{en ? "THE COMMUNITY RAID COMPENDIUM" : "LA GUÍA DEFINITIVA DE LA RAID"}</div>
                <h1 className="hero-title">{en ? <>MASTER THE<span>ENCOUNTER.</span></> : <>DOMINA EL<span>ENCUENTRO.</span></>}</h1>
                <p className="hero-copy">{en ? "Mechanics, attack patterns and visual cheat sheets. Everything organized to help your party learn the fight and execute with confidence." : "Mecánicas, patrones de ataque y cheatsheets visuales. Todo organizado para que tu grupo aprenda el combate y lo ejecute con confianza."}</p>
                <a className="gate-link" href="#gates">{en ? "EXPLORE THE GATES" : "EXPLORAR LAS PUERTAS"} <ArrowDown size={16} /></a>
            </div>
        </section>
        <main>
            <section className="section" id="gates"><div className="container">
                <div className="section-heading"><div><div className="eyebrow">{en ? "CHOOSE YOUR ENCOUNTER" : "ELIGE TU ENCUENTRO"}</div><h2 className="section-title">{en ? "Belgardin · Two gates" : "Belgardin · Dos puertas"}</h2></div><p className="muted" style={{ maxWidth: 390, margin: 0 }}>{en ? "Each gate has its own dedicated guide, organized from essential mechanics to regular patterns." : "Cada puerta tiene su propia guía, desde las mecánicas esenciales hasta los patrones habituales."}</p></div>
                <div className="gate-grid">
                    <Link className="gate-card" href={`/${language}/gates/1`}><Image src="/images/boss-original.webp" alt="Escenario gótico de la puerta 1" fill sizes="(max-width: 760px) 100vw, 50vw" /><div className="gate-card-content"><span className="gate-number">GATE 01</span><h3>{en ? "Belgardin" : "Belgardin"}</h3><p>{en ? "Mechanics, patterns, positioning and video breakdowns." : "Mecánicas, patterns, posicionamiento y vídeos explicativos."}</p><span className="gate-link">{en ? "OPEN THE GUIDE" : "ABRIR LA GUÍA"} <ArrowRight size={16} /></span></div></Link>
                    <Link className="gate-card" href={`/${language}/gates/2`}><Image src="/images/gate-2.webp" alt="Castillo oscuro bajo una tormenta violeta, puerta 2" fill sizes="(max-width: 760px) 100vw, 50vw" /><div className="gate-card-content"><span className="gate-number">GATE 02</span><h3>{en ? "Phetus an Kragma" : "Phetus an Kragma"}</h3><p>{en ? "A separate reference for the second phase of the raid." : "Una referencia independiente para la segunda parte de la raid."}</p><span className="gate-link">{en ? "OPEN THE GUIDE" : "ABRIR LA GUÍA"} <ArrowRight size={16} /></span></div></Link>
                </div>
                <div className="info-strip">
                    <article className="info-tile"><ShieldAlert color="#c3a8ff" size={22} /><strong>{en ? "Mechanics first" : "Mecánicas primero"}</strong><p>{en ? "Clear steps, wipe conditions and key warnings." : "Pasos claros, condiciones de wipe y avisos importantes."}</p></article>
                    <article className="info-tile"><Crosshair color="#c3a8ff" size={22} /><strong>{en ? "Patterns explained" : "Patterns explicados"}</strong><p>{en ? "Recognize telegraphs, safe zones and dodges." : "Reconoce indicadores, zonas seguras y esquivas."}</p></article>
                    <article className="info-tile"><BookOpen color="#c3a8ff" size={22} /><strong>{en ? "Quick reference" : "Consulta rápida"}</strong><p>{en ? "Cheat sheets and clips for a last-minute review." : "Cheatsheets y vídeos para repasar antes del combate."}</p></article>
                </div>
            </div></section>
        </main>
        <footer className="footer"><div className="container" style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}><span>Belgardin Guide · LOST ARK</span><span>{en ? "ArtaXer guide · Unofficial fan project" : "Guía de ArtraXer · Proyecto de fans no oficial"}</span></div></footer>
    </>;
}

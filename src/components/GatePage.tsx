"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, CircleAlert, Crosshair, Flame, ListChecks } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { gates } from "@/content/gates";
import GuideEntry from "@/components/GuideEntry";
import Cheatsheet from "@/components/Cheatsheet";

export default function GatePage({ gateNumber }: { gateNumber: 1 | 2 }) {
    const { language } = useLanguage();
    const lang = language === "en" ? "en" : "es";
    const en = lang === "en";
    const gate = gates[gateNumber];
    const icons = { overview: BookOpen, mechanics: CircleAlert, patterns: Crosshair, rumble: Flame, cheatsheet: ListChecks };
    const labels = en
        ? { back: "BACK TO RAID", subtitle: "GATE GUIDE", contents: "ON THIS PAGE", status: "STRUCTURE READY · CONTENT TO VERIFY", next: "NEXT: GATE 2", previous: "PREVIOUS: GATE 1", home: "HOME", overviewNote: "Only add encounter facts once they have been checked against reliable sources or in-game footage." }
        : { back: "VOLVER A LA RAID", subtitle: "GUÍA DE LA PUERTA", contents: "EN ESTA PÁGINA", status: "ESTRUCTURA LISTA · CONTENIDO POR VERIFICAR", next: "SIGUIENTE: PUERTA 2", previous: "ANTERIOR: PUERTA 1", home: "INICIO", overviewNote: "Añade datos del encuentro cuando estén contrastados con fuentes fiables o con imágenes del juego." };

    return <>
        <SiteHeader />
        <section className="page-hero">
            <Image
                src={gate.image}
                alt={en ? "Fantasy artwork for the raid guide" : "Ilustración fantástica para la guía de raid"}
                fill
                priority
                sizes="100vw"
                style={{
                    objectFit: "cover",
                    objectPosition: "center",
                    zIndex: 0,
                }}
            />

            <div className="container page-hero-content" style={{ position: "relative", zIndex: 1 }}>
                <Link href="/" className="back-link">
                    <ArrowLeft size={16} />
                    {labels.back}
                </Link>

                <div className="eyebrow">{labels.subtitle} · 0{gateNumber}</div>

                <h1 className="page-title">
                    {en ? "GATE" : "PUERTA"} 0{gateNumber}
                </h1>

                <p className="muted" style={{ maxWidth: 620 }}>
                    {gate.summary[lang]}
                </p>
            </div>
        </section>
        <main className="section"><div className="container guide-layout">
            <aside className="guide-sidebar"><h2>{labels.contents}</h2><nav>{gate.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title[lang]}</a>)}</nav></aside>
            <div className="guide-main"><div className="status-pill">● {labels.status}</div>
                {gate.sections.map(section => {
                    const Icon = icons[section.id]; return <section className="content-section" id={section.id} key={section.id}>
                        <div className="section-title-row"><span className="brand-mark"><Icon size={18} /></span><div><h2>{section.title[lang]}</h2><p>{section.description[lang]}</p></div></div>
                        {section.id === "overview" && <div className="placeholder-note">{labels.overviewNote}</div>}
                        {section.id === "mechanics" && <div className="guide-entry-list">{gate.mechanics.map(entry => <GuideEntry key={entry.id} entry={entry} language={lang} type="mechanic" />)}</div>}
                        {section.id === "patterns" && <div className="guide-entry-list">{gate.patterns.map(entry => <GuideEntry key={entry.id} entry={entry} language={lang} type="pattern" />)}</div>}
                        {section.id === "rumble" && <div className="guide-entry-list">{gate.rumble.map(entry => <GuideEntry key={entry.id} entry={entry} language={lang} type="rumble" />)}</div>}
                        {section.id === "cheatsheet" && <Cheatsheet image={gate.cheatsheet.image} alt={gate.cheatsheet.alt[lang]} language={lang} />}
                    </section>;
                })}
                <div className="gate-pagination"><Link href={gateNumber === 1 ? `/${language}/gates/2` : `/${language}/gates/1`} className="gate-link">{gateNumber === 1 ? labels.next : labels.previous} <ArrowRight size={16} /></Link><Link href={`/${language}/`} className="gate-link">{labels.home}</Link></div>
            </div>
        </div></main >
        <footer className="footer"><div className="container">RAID ATLAS · LOST ARK · {en ? "Unofficial fan project" : "Proyecto de fans no oficial"}</div></footer>
    </>;
}

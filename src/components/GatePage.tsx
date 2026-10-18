"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CircleAlert,
  Crosshair,
  Flame,
  ListChecks,
  Sun,
  FlaskConical,
  AlertTriangle,
  Search,
  X,
  ChevronsDown,
  ChevronsUp,
  ShieldAlert,
  Swords,
  Share2,
  Check,
  ChevronUp,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { gates, type GuideEntryData } from "@/content/gates";
import GuideEntry from "@/components/GuideEntry";
import Cheatsheet from "@/components/Cheatsheet";
import BossHpTimeline from "@/components/BossHpTimeline";

export default function GatePage({ gateNumber }: { gateNumber: 1 | 2 }) {
  const { language } = useLanguage();
  const lang = language === "en" ? "en" : "es";
  const isEn = lang === "en";
  const gate = gates[gateNumber];

  // Search & filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<"all" | "wipe" | "important" | "normal">("all");
  const [expandAll, setExpandAll] = useState<boolean | undefined>(undefined);
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);

  const icons = {
    overview: BookOpen,
    mechanics: CircleAlert,
    "special-patterns": Sparkles,
    patterns: Crosshair,
    rumble: Flame,
    cheatsheet: ListChecks,
  };

  const labels = isEn
    ? {
      back: "BACK TO RAID OVERVIEW",
      subtitle: "RAID COMPENDIUM",
      contents: "ON THIS PAGE",
      next: "NEXT: GATE 02 — PHETUS AN KRAGMA",
      previous: "PREVIOUS: GATE 01 — BELGARDIN",
      home: "ALL GATES",
      searchPlaceholder: "Search mechanic or pattern (e.g. medusa, pizza, stagger, 190, counter...)",
      filterAll: "All",
      filterWipe: "Wipe risk",
      filterImportant: "Important",
      filterNormal: "Normal",
      expandAll: "Expand all",
      collapseAll: "Collapse all",
      clearSearch: "Clear",
      noResults: "No mechanics or patterns found matching your search.",
      resetFilters: "Reset filters",
      copyGuideLink: "Share guide",
      copiedToast: "Link copied to clipboard!",
      jumpTo: "Jump to section",
      bossTitle: "BELGARDIN",
      bossSubtitle: "Apostle of the Nightmare · Kazeros Raid Act 2",
      gate1Tab: "GATE 01 · BELGARDIN",
      gate2Tab: "GATE 02 · PHETUS AN KRAGMA",
      playersBadge: "8 PLAYERS",
      weaknessBadge: "HOLY WEAKNESS",
      diffBadge: "NORMAL & NIGHTMARE",
      hpBarTitle: "Boss HP Timeline",
    }
    : {
      back: "VOLVER AL RESUMEN DEL RAID",
      subtitle: "COMPENDIO DE RAID",
      contents: "EN ESTA PÁGINA",
      next: "SIGUIENTE: PUERTA 02 — PHETUS AN KRAGMA",
      previous: "ANTERIOR: PUERTA 01 — BELGARDIN",
      home: "TODAS LAS PUERTAS",
      searchPlaceholder: "Buscar mecánica o patrón (ej. medusa, pizza, stagger, 190, counter...)",
      filterAll: "Todos",
      filterWipe: "Riesgo de wipe",
      filterImportant: "Importantes",
      filterNormal: "Normales",
      expandAll: "Expandir todos",
      collapseAll: "Colapsar todos",
      clearSearch: "Limpiar",
      noResults: "No se han encontrado mecánicas ni patrones con ese término.",
      resetFilters: "Restablecer filtros",
      copyGuideLink: "Compartir guía",
      copiedToast: "¡Enlace copiado al portapapeles!",
      jumpTo: "Ir a sección",
      bossTitle: "BELGARDIN",
      bossSubtitle: "Apóstol de la Pesadilla · Raid de Kazeros Acto 2",
      gate1Tab: "PUERTA 01 · BELGARDIN",
      gate2Tab: "PUERTA 02 · PHETUS AN KRAGMA",
      playersBadge: "8 JUGADORES",
      weaknessBadge: "DEBILIDAD A LUZ",
      diffBadge: "NORMAL, HARD Y PESADILLA",
      hpBarTitle: "Línea Temporal de HP",
    };

  // Scrollspy & Back to Top listener
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      // Section scrollspy
      const sectionIds = gate.sections.map((s) => s.id);
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [gate.sections]);

  // Handle URL hash on load
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.substring(1);
      setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          if (target.tagName.toLowerCase() === "details") {
            (target as HTMLDetailsElement).open = true;
          }
        }
      }, 300);
    }
  }, []);

  // Filter entry helper
  const filterEntries = (entries: GuideEntryData[]) => {
    return entries.filter((entry) => {
      // Severity filter
      if (severityFilter !== "all" && entry.severity !== severityFilter) {
        if (severityFilter === "normal" && entry.severity !== undefined && entry.severity !== "normal") {
          return false;
        }
        if (severityFilter !== "normal" && entry.severity !== severityFilter) {
          return false;
        }
      }

      // Search query filter
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const titleMatch = entry.title[lang].toLowerCase().includes(q);
      const summaryMatch = entry.summary[lang].toLowerCase().includes(q);
      const recognitionMatch = entry.recognition?.[lang]?.toLowerCase().includes(q) ?? false;
      const instructionMatch = entry.instructions.some((inst) => inst[lang].toLowerCase().includes(q));
      const tipMatch = entry.tips?.some((tip) => tip[lang].toLowerCase().includes(q)) ?? false;
      const hpMatch = entry.hpBar ? String(entry.hpBar).includes(q) : false;

      return titleMatch || summaryMatch || recognitionMatch || instructionMatch || tipMatch || hpMatch;
    });
  };

  const filteredMechanics = useMemo(() => filterEntries(gate.mechanics), [gate.mechanics, searchQuery, severityFilter, lang]);
  const filteredSpecialPatterns = useMemo(() => filterEntries(gate.specialPatterns || []), [gate.specialPatterns, searchQuery, severityFilter, lang]);
  const filteredPatterns = useMemo(() => filterEntries(gate.patterns), [gate.patterns, searchQuery, severityFilter, lang]);
  const filteredRumble = useMemo(() => filterEntries(gate.rumble), [gate.rumble, searchQuery, severityFilter, lang]);

  const totalFilteredCount =
    filteredMechanics.length +
    filteredSpecialPatterns.length +
    filteredPatterns.length +
    filteredRumble.length;
  const isFiltering = searchQuery.trim() !== "" || severityFilter !== "all";

  // Counts for sidebar badges
  const allEntries = useMemo(() => {
    return [
      ...gate.mechanics,
      ...(gate.specialPatterns || []),
      ...gate.patterns,
      ...gate.rumble,
    ];
  }, [gate]);

  const totalWipeCount = useMemo(() => {
    return allEntries.filter((e) => e.severity === "wipe").length;
  }, [allEntries]);

  const totalImportantCount = useMemo(() => {
    return allEntries.filter((e) => e.severity === "important").length;
  }, [allEntries]);

  const totalNormalCount = useMemo(() => {
    return allEntries.filter((e) => !e.severity || e.severity === "normal").length;
  }, [allEntries]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyGuideLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setPageCopied(true);
      setTimeout(() => setPageCopied(false), 2500);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <SiteHeader />

      {/* Hero Section */}
      <section className="gate-hero-container">
        <Image
          src={gate.image}
          alt={gate.bossName ? gate.bossName[lang] : "Belgardin Raid"}
          fill
          priority
          sizes="100vw"
          className="gate-hero-bg-img"
        />
        <div className="gate-hero-vignette" />

        <div className="container gate-hero-inner">
          {/* Top navigation row: back link and gate switcher */}
          <div className="hero-top-nav">
            <Link href={`/${lang}/`} className="hero-back-link">
              <ArrowLeft size={15} />
              <span>{labels.back}</span>
            </Link>

            {/* Quick Gate Switcher */}
            <div className="gate-switcher-pills" role="navigation" aria-label="Gate navigation">
              <Link
                href={`/${lang}/gates/1`}
                className={`gate-pill-btn ${gateNumber === 1 ? "active" : ""}`}
              >
                <span className="gate-pill-indicator" />
                {labels.gate1Tab}
              </Link>
              <Link
                href={`/${lang}/gates/2`}
                className={`gate-pill-btn ${gateNumber === 2 ? "active" : ""}`}
              >
                <span className="gate-pill-indicator" />
                {labels.gate2Tab}
              </Link>
            </div>
          </div>

          {/* Badges strip */}
          <div className="hero-meta-strip">
            <span className="meta-badge meta-eyebrow">
              <Sparkles size={12} className="meta-badge-icon" />
              {labels.subtitle} · 0{gateNumber}
            </span>
            <span className="meta-badge meta-type">
              <Shield size={12} className="meta-badge-icon" />
              {labels.playersBadge}
            </span>
            <span className="meta-badge meta-weakness">
              <Sun size={12} className="meta-badge-icon text-amber-400" />
              {labels.weaknessBadge}
            </span>
            <span className="meta-badge meta-diff">
              <Zap size={12} className="meta-badge-icon text-violet-400" />
              {labels.diffBadge}
            </span>
          </div>

          {/* Main Title */}
          <div className="hero-heading-group">
            <h1 className="hero-main-title">
              <span className="hero-title-prefix">{isEn ? "GATE" : "PUERTA"} 0{gateNumber} : </span>
              <span className="hero-title-highlight">
                {gate.bossName ? gate.bossName[lang].toUpperCase() : "BELGARDIN"}
              </span>
            </h1>
            {gate.subtitle && (
              <p className="hero-boss-subtitle">{gate.subtitle[lang]}</p>
            )}
          </div>

          <p className="hero-summary-text">{gate.summary[lang]}</p>

          {/* Quick jump anchor links */}
          <div className="hero-quick-actions">
            <button
              type="button"
              onClick={handleCopyGuideLink}
              className="hero-action-chip share-chip"
              title={isEn ? "Copy page link" : "Copiar enlace de la página"}
            >
              {pageCopied ? <Check size={15} className="text-emerald-400" /> : <Share2 size={15} />}
              <span>{pageCopied ? labels.copiedToast : labels.copyGuideLink}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Guide Content */}
      <main className="section guide-main-wrapper">
        <div className="container guide-layout">
          {/* Sticky Sidebar */}
          <aside className="guide-sidebar">
            <div className="sidebar-inner">
              <div className="sidebar-header">
                <h2>{labels.contents}</h2>
              </div>

              <nav className="sidebar-nav">
                {gate.sections.map((section) => {
                  const Icon = icons[section.id];
                  const isActive = activeSection === section.id;
                  let count = 0;
                  if (section.id === "mechanics") count = gate.mechanics.length;
                  if (section.id === "special-patterns") count = gate.specialPatterns?.length || 0;
                  if (section.id === "patterns") count = gate.patterns.length;
                  if (section.id === "rumble") count = gate.rumble.length;

                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`sidebar-nav-link ${isActive ? "active" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(section.id);
                      }}
                    >
                      <span className="sidebar-link-left">
                        <Icon size={16} className="sidebar-link-icon" />
                        <span>{section.title[lang]}</span>
                      </span>
                      {count > 0 && <span className="sidebar-link-count">{count}</span>}
                    </a>
                  );
                })}
              </nav>

              {/* Sidebar Quick Stats Card */}
              <div className="sidebar-stats-card">
                <div className="stats-card-row">
                  <span className="stat-label">
                    <ShieldAlert size={13} className="text-rose-400 inline mr-1" />
                    {labels.filterWipe}:
                  </span>
                  <span className="stat-value text-rose-400 font-bold">{totalWipeCount}</span>
                </div>
                <div className="stats-card-row">
                  <span className="stat-label">
                    <AlertTriangle size={13} className="text-amber-400 inline mr-1" />
                    {labels.filterImportant}:
                  </span>
                  <span className="stat-value text-amber-400 font-bold">{totalImportantCount}</span>
                </div>
                <div className="stats-card-row">
                  <span className="stat-label">
                    <Swords size={13} className="text-violet-300 inline mr-1" />
                    {labels.filterNormal}:
                  </span>
                  <span className="stat-value text-violet-300 font-bold">{totalNormalCount}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Guide Main Content Area */}
          <div className="guide-main">
            {/* Filter & Search Bar Toolbar */}
            <div className="guide-filter-toolbar">
              <div className="search-box-wrapper">
                <Search size={17} className="search-input-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={labels.searchPlaceholder}
                  className="guide-search-input"
                  aria-label={labels.searchPlaceholder}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="search-clear-btn"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div className="toolbar-controls-row">
                {/* Severity Filter Chips */}
                <div className="severity-filter-chips" role="group" aria-label="Filter by severity">
                  <button
                    type="button"
                    onClick={() => setSeverityFilter("all")}
                    className={`filter-chip ${severityFilter === "all" ? "active" : ""}`}
                  >
                    {labels.filterAll}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSeverityFilter("wipe")}
                    className={`filter-chip chip-wipe ${severityFilter === "wipe" ? "active" : ""}`}
                  >
                    <ShieldAlert size={13} />
                    {labels.filterWipe}
                    <span className="chip-badge">{totalWipeCount}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSeverityFilter("important")}
                    className={`filter-chip chip-important ${severityFilter === "important" ? "active" : ""}`}
                  >
                    <AlertTriangle size={13} />
                    {labels.filterImportant}
                    <span className="chip-badge">{totalImportantCount}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSeverityFilter("normal")}
                    className={`filter-chip chip-normal ${severityFilter === "normal" ? "active" : ""}`}
                  >
                    <Swords size={13} />
                    {labels.filterNormal}
                    <span className="chip-badge">{totalNormalCount}</span>
                  </button>
                </div>

                {/* Expand / Collapse Accordions */}
                <div className="expand-collapse-buttons">
                  <button
                    type="button"
                    onClick={() => setExpandAll(true)}
                    className="accordion-control-btn"
                    title={labels.expandAll}
                  >
                    <ChevronsDown size={15} />
                    <span className="hidden sm:inline">{labels.expandAll}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandAll(false)}
                    className="accordion-control-btn"
                    title={labels.collapseAll}
                  >
                    <ChevronsUp size={15} />
                    <span className="hidden sm:inline">{labels.collapseAll}</span>
                  </button>
                </div>
              </div>

              {/* Filtering Status Note */}
              {isFiltering && (
                <div className="filter-status-banner">
                  <span>
                    {isEn
                      ? `Showing ${totalFilteredCount} matching results`
                      : `Mostrando ${totalFilteredCount} resultados`}
                    {searchQuery && (
                      <strong className="text-violet-300"> &ldquo;{searchQuery}&rdquo;</strong>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSeverityFilter("all");
                    }}
                    className="reset-filters-btn"
                  >
                    {labels.resetFilters}
                  </button>
                </div>
              )}
            </div>

            {/* Boss HP Milestone Timeline (Gate 1) */}
            {gateNumber === 1 && !isFiltering && (
              <div className="timeline-section-wrapper">
                <BossHpTimeline
                  language={lang}
                  onSelectMilestone={(id) => {
                    const el = document.getElementById(id);
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth", block: "center" });
                      if (el.tagName.toLowerCase() === "details") {
                        (el as HTMLDetailsElement).open = true;
                      }
                    }
                  }}
                />
              </div>
            )}

            {/* Content Sections */}
            {gate.sections.map((section) => {
              const Icon = icons[section.id];

              // Section visibility when filtering
              if (isFiltering) {
                if (section.id === "overview" && (searchQuery.trim() || severityFilter !== "all")) {
                  return null;
                }
                if (section.id === "cheatsheet" && (searchQuery.trim() || severityFilter !== "all")) {
                  return null;
                }
                if (section.id === "mechanics" && filteredMechanics.length === 0) {
                  return null;
                }
                if (section.id === "special-patterns" && filteredSpecialPatterns.length === 0) {
                  return null;
                }
                if (section.id === "patterns" && filteredPatterns.length === 0) {
                  return null;
                }
                if (section.id === "rumble" && filteredRumble.length === 0) {
                  return null;
                }
              }

              return (
                <section className="content-section" id={section.id} key={section.id}>
                  <div className="section-title-row">
                    <span className="brand-mark section-icon-mark">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h2>{section.title[lang]}</h2>
                      <p>{section.description[lang]}</p>
                    </div>
                  </div>

                  {/* OVERVIEW SECTION */}
                  {section.id === "overview" && (
                    <>
                      {"overviewInfo" in gate && gate.overviewInfo && (
                        <div
                          className={`overview-grid ${gate.overviewInfo.debuff ? "has-debuff" : "two-cards no-debuff"
                            }`}
                        >
                          {/* Weakness Card */}
                          <article className="overview-card weakness-card">
                            <div className="overview-card-header">
                              <div className="overview-card-icon weakness-icon">
                                <Sun size={24} />
                              </div>
                              <span className="card-badge weakness-badge">
                                {isEn ? "ELEMENT" : "ELEMENTO"}
                              </span>
                            </div>
                            <h3>{gate.overviewInfo.weakness.title[lang]}</h3>
                            <div className="weakness-value-wrap">
                              <strong className="weakness-value">
                                {gate.overviewInfo.weakness.value[lang]}
                              </strong>
                              <span className="set-tag">LoS 18 / 30</span>
                            </div>
                            <p className="weakness-desc">{gate.overviewInfo.weakness.description[lang]}</p>
                          </article>

                          {/* Consumables Card */}
                          <article className="overview-card consumables-card">
                            <div className="overview-card-header">
                              <div className="overview-card-icon consumables-icon">
                                <FlaskConical size={24} />
                              </div>
                              <span className="card-badge consumables-badge">
                                {isEn ? "BATTLE ITEMS" : "OBJETOS"}
                              </span>
                            </div>
                            <h3>{gate.overviewInfo.consumables.title[lang]}</h3>
                            <ul className="consumables-tags-list">
                              {gate.overviewInfo.consumables.items[lang].map((item) => (
                                <li key={item} className="consumable-item-tag">
                                  <span className="consumable-dot" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="consumables-subtext">
                              {isEn
                                ? "Essential battle items to pass stagger checks and burst phases."
                                : "Objetos indispensables para superar los checks de stagger y burst."}
                            </p>
                          </article>

                          {/* Debuff Card */}
                          {gate.overviewInfo.debuff && (
                            <article className="overview-card debuff-card">
                              <div className="overview-card-header">
                                <div className="overview-card-icon debuff-icon">
                                  <AlertTriangle size={24} />
                                </div>
                                <span className="card-badge debuff-badge">
                                  {isEn ? "LETHAL" : "LETAL"}
                                </span>
                              </div>
                              <h3>{gate.overviewInfo.debuff.title[lang]}</h3>
                              <p className="debuff-desc">{gate.overviewInfo.debuff.description[lang]}</p>

                              <div className="debuff-gauges-container">
                                <div className="debuff-limit-gauge gauge-nightmare">
                                  <div className="gauge-label-row">
                                    <span className="gauge-title">{isEn ? "Nightmare Mode" : "Modo Pesadilla"}</span>
                                    <span className="gauge-max">6 {isEn ? "stacks max" : "cargas máx"}</span>
                                  </div>
                                  <div className="gauge-pips-row">
                                    {[1, 2, 3, 4, 5, 6].map((pip) => (
                                      <span key={pip} className="gauge-pip pip-nightmare" />
                                    ))}
                                  </div>
                                  <span className="gauge-warning-text">
                                    {gate.overviewInfo.debuff.nightmare[lang]}
                                  </span>
                                </div>

                                <div className="debuff-limit-gauge gauge-normal">
                                  <div className="gauge-label-row">
                                    <span className="gauge-title">{isEn ? "Normal & Hard" : "Normal y Difícil"}</span>
                                    <span className="gauge-max">10 {isEn ? "stacks max" : "cargas máx"}</span>
                                  </div>
                                  <div className="gauge-pips-row">
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((pip) => (
                                      <span key={pip} className="gauge-pip pip-normal" />
                                    ))}
                                  </div>
                                  <span className="gauge-warning-text">
                                    {gate.overviewInfo.debuff.normalHard[lang]}
                                  </span>
                                </div>
                              </div>
                            </article>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {/* MECHANICS LIST */}
                  {section.id === "mechanics" && (
                    <div className="guide-entry-list">
                      {filteredMechanics.map((entry) => (
                        <GuideEntry
                          key={entry.id}
                          entry={entry}
                          language={lang}
                          type="mechanic"
                          isOpen={expandAll}
                        />
                      ))}
                    </div>
                  )}

                  {/* SPECIAL PATTERNS LIST (GATE 2) */}
                  {section.id === "special-patterns" && (
                    <div className="guide-entry-list">
                      {filteredSpecialPatterns.map((entry) => (
                        <GuideEntry
                          key={entry.id}
                          entry={entry}
                          language={lang}
                          type="special-pattern"
                          isOpen={expandAll}
                        />
                      ))}
                    </div>
                  )}

                  {/* PATTERNS LIST */}
                  {section.id === "patterns" && (
                    <div className="guide-entry-list">
                      {filteredPatterns.map((entry) => (
                        <GuideEntry
                          key={entry.id}
                          entry={entry}
                          language={lang}
                          type="pattern"
                          isOpen={expandAll}
                        />
                      ))}
                    </div>
                  )}

                  {/* RUMBLE LIST */}
                  {section.id === "rumble" && (
                    <div className="guide-entry-list">
                      {filteredRumble.map((entry) => (
                        <GuideEntry
                          key={entry.id}
                          entry={entry}
                          language={lang}
                          type="rumble"
                          isOpen={expandAll}
                        />
                      ))}
                    </div>
                  )}

                  {/* CHEATSHEET */}
                  {section.id === "cheatsheet" && (
                    <Cheatsheet
                      image={gate.cheatsheet.image}
                      alt={gate.cheatsheet.alt[lang]}
                      language={lang}
                    />
                  )}
                </section>
              );
            })}

            {/* No search results fallback */}
            {isFiltering && totalFilteredCount === 0 && (
              <div className="no-results-panel">
                <Search size={32} className="no-results-icon" />
                <h3>{labels.noResults}</h3>
                <p>
                  {isEn
                    ? "Try searching for a different keyword like 'counter', 'stagger', 'coffin', 'pizza' or 'medusa'."
                    : "Prueba con otro término como 'counter', 'stagger', 'ataúdes', 'pizza' o 'medusa'."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSeverityFilter("all");
                  }}
                  className="reset-filters-btn large-btn"
                >
                  {labels.resetFilters}
                </button>
              </div>
            )}

            {/* Gate Bottom Pagination */}
            <div className="gate-pagination-cards">
              <Link
                href={gateNumber === 1 ? `/${lang}/gates/2` : `/${lang}/gates/1`}
                className="gate-nav-card next-gate-card"
              >
                <div className="gate-nav-card-text">
                  <span className="gate-nav-subtitle">
                    {gateNumber === 1 ? (isEn ? "CONTINUE RAID" : "CONTINUAR RAID") : (isEn ? "PREVIOUS ENCOUNTER" : "ENCUENTRO ANTERIOR")}
                  </span>
                  <strong className="gate-nav-title">
                    {gateNumber === 1 ? labels.next : labels.previous}
                  </strong>
                </div>
                <div className="gate-nav-icon-circle">
                  <ArrowRight size={20} />
                </div>
              </Link>

              <Link href={`/${lang}/`} className="gate-nav-card home-gate-card">
                <div className="gate-nav-card-text">
                  <span className="gate-nav-subtitle">{labels.subtitle}</span>
                  <strong className="gate-nav-title">{labels.home}</strong>
                </div>
                <div className="gate-nav-icon-circle">
                  <BookOpen size={20} />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="scroll-to-top-fab"
          aria-label={isEn ? "Scroll to top" : "Volver arriba"}
          title={isEn ? "Scroll to top" : "Volver arriba"}
        >
          <ChevronUp size={20} />
        </button>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <span>LOST ARK · {isEn ? "Unofficial fan project" : "Proyecto de fans no oficial"}</span>
          <span>{isEn ? "Designed for Belgardin Raid Clear" : "Diseñado para la raid de Belgardin"}</span>
          <span className="footer-attribution">
            {isEn ? (
              <>Video clips from{" "}
                <a href="https://www.youtube.com/@memorizer92" target="_blank" rel="noopener noreferrer">
                  Memorizer
                </a>
                {" "}— mention for the reference footage.
              </>
            ) : (
              <>Clips de vídeo de{" "}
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

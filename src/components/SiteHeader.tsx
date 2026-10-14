"use client";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function SiteHeader() {
  const { language, toggleLanguage } = useLanguage();
  return <header className="topbar"><div className="container topbar-inner">
    <Link href="/" className="brand" aria-label="Belgardin Guide home"><span className="brand-mark">BG</span><span>BELGARDIN GUIDE</span></Link>
    <button className="lang-button" onClick={toggleLanguage} aria-label="Change language">{language === "es" ? "ES · EN" : "EN · ES"}</button>
  </div></header>;
}

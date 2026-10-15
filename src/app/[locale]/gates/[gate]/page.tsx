import { notFound } from "next/navigation";
import GatePage from "@/components/GatePage";
import type { Language } from "@/components/LanguageProvider";

const locales = ["es", "en"];

export function generateStaticParams() {
  return [
    { locale: "es", gate: "1" },
    { locale: "es", gate: "2" },
    { locale: "en", gate: "1" },
    { locale: "en", gate: "2" },
  ];
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; gate: string }>;
}) {
  const { locale, gate } = await params;

  if (!locales.includes(locale)) notFound();
  if (gate !== "1" && gate !== "2") notFound();

  return <GatePage gateNumber={gate === "1" ? 1 : 2} />;
}
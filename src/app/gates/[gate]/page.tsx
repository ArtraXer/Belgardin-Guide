import { notFound } from "next/navigation";
import { LanguageProvider } from "@/components/LanguageProvider";
import GatePage from "@/components/GatePage";

export function generateStaticParams() { return [{ gate: "1" }, { gate: "2" }]; }
export default async function Page({ params }: { params: Promise<{ gate: string }> }) {
  const { gate } = await params;
  if (gate !== "1" && gate !== "2") notFound();
  return <LanguageProvider><GatePage gateNumber={gate === "1" ? 1 : 2} /></LanguageProvider>;
}

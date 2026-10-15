import { notFound } from "next/navigation";
import {
    LanguageProvider,
    type Language,
} from "@/components/LanguageProvider";

const locales = ["es", "en"] as const;

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!locales.includes(locale as Language)) {
        notFound();
    }

    return (
        <LanguageProvider locale={locale as Language}>
            {children}
        </LanguageProvider>
    );
}
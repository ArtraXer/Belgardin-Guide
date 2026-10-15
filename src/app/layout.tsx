import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Belgardin Guide",
  description:
    "Guía bilingüe de Lost Ark con mecánicas, patterns, cheatsheets y vídeos de raid.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.ico", type: "image/ico" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <div className="site-shell">{children}</div>
      </body>
    </html>
  );
}
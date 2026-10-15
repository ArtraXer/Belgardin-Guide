"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();

  // Detect locale from the URL path (e.g. /en/... or /es/...)
  const isEn = pathname?.startsWith("/en");
  const locale = isEn ? "en" : "es";

  return (
    <div className="not-found-shell">
      <div className="not-found-content">
        <div className="not-found-code">404</div>
        <h1 className="not-found-title">
          {isEn ? "Page not found" : "Página no encontrada"}
        </h1>
        <p className="not-found-message">
          {isEn
            ? "The page you're looking for doesn't exist or has been moved."
            : "La página que buscas no existe o ha sido movida."}
        </p>
        <Link href={`/${locale}/`} className="not-found-btn">
          {isEn ? "Back to home" : "Volver al inicio"}
        </Link>
      </div>
    </div>
  );
}

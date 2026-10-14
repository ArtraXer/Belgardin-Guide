import { AlertTriangle, ShieldAlert, ChevronDown } from "lucide-react";
import type { GuideEntryData } from "@/content/gates";

type GuideEntryProps = {
    entry: GuideEntryData;
    language: "es" | "en";
    type: "mechanic" | "pattern" | "rumble";
};

export default function GuideEntry({
    entry,
    language,
    type,
}: GuideEntryProps) {
    const text = (value: { es: string; en: string }) => value[language];

    const severity = entry.severity ?? "normal";

    const severityLabel =
        severity === "wipe"
            ? language === "es"
                ? "Riesgo de wipe"
                : "Wipe risk"
            : severity === "important"
                ? language === "es"
                    ? "Importante"
                    : "Important"
                : language === "es"
                    ? "Normal"
                    : "Normal";

    const kindLabel =
        type === "mechanic"
            ? language === "es"
                ? "MECÁNICA"
                : "MECHANIC"
            : type === "rumble"
                ? "RUMBLE"
                : language === "es"
                    ? "PATRÓN"
                    : "PATTERN";

    const videoTitle = `${text(entry.title)} - ${language === "es" ? "Vídeo explicativo" : "Explanatory video"
        }`;

    const videoParams = new URLSearchParams();

    if (entry.videoStart !== undefined) {
        videoParams.set("start", String(entry.videoStart));
    }

    if (entry.videoEnd !== undefined) {
        videoParams.set("end", String(entry.videoEnd));
    }

    const embedSrc = entry.videoId
        ? `https://www.youtube.com/embed/${encodeURIComponent(entry.videoId)}?${videoParams.toString()}`
        : null;

    const watchHref = entry.videoId
        ? `https://www.youtube.com/watch?v=${encodeURIComponent(entry.videoId)}${entry.videoStart !== undefined
            ? `&t=${entry.videoStart}s`
            : ""
        }`
        : null;

    return (
        <details
            className={`guide-entry ${severity !== "normal" ? `guide-entry-${severity}` : ""
                }`}
        >
            <summary className="guide-entry-summary">
                <div className="guide-entry-summary-content">
                    <div className="guide-entry-top">
                        <span className="guide-entry-badge">
                            {severity === "wipe" ? (
                                <ShieldAlert size={14} />
                            ) : severity === "important" ? (
                                <AlertTriangle size={14} />
                            ) : null}
                            {severityLabel}
                        </span>

                        <span className="guide-entry-kind">
                            {kindLabel}
                        </span>
                    </div>

                    <h3>{text(entry.title)}</h3>
                </div>

                <ChevronDown
                    className="guide-entry-chevron"
                    size={20}
                    aria-hidden="true"
                />
            </summary>

            <div className="guide-entry-content">
                <p>{text(entry.summary)}</p>

                {entry.recognition && (
                    <section className="guide-entry-block">
                        <h4>
                            {language === "es"
                                ? "Cómo identificarlo"
                                : "How to recognize it"}
                        </h4>

                        <p>{text(entry.recognition)}</p>
                    </section>
                )}

                <section className="guide-entry-block">
                    <h4>
                        {language === "es"
                            ? "Cómo actuar"
                            : "What to do"}
                    </h4>

                    <ol>
                        {entry.instructions.map((step, index) => (
                            <li key={`${entry.id}-step-${index}`}>
                                {text(step)}
                            </li>
                        ))}
                    </ol>
                </section>

                {entry.image && (
                    <section className="entry-image">
                        <h4>
                            {language === "es"
                                ? "Imagen de referencia"
                                : "Reference image"}
                        </h4>

                        <a
                            href={entry.image}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <img
                                src={entry.image}
                                alt={text(entry.title)}
                                loading="lazy"
                            />
                        </a>
                    </section>
                )}

                {entry.tips && entry.tips.length > 0 && (
                    <section className="guide-entry-tips">
                        <h4>
                            {language === "es" ? "Consejos" : "Tips"}
                        </h4>

                        <ul>
                            {entry.tips.map((tip, index) => (
                                <li key={`${entry.id}-tip-${index}`}>
                                    {text(tip)}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {embedSrc && watchHref && (
                    <section className="entry-video">
                        <h4>
                            {language === "es"
                                ? "Vídeo explicativo"
                                : "Explanatory video"}
                        </h4>

                        <div className="video-frame">
                            <iframe
                                src={embedSrc}
                                title={videoTitle}
                                loading="lazy"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>

                        <a
                            href={watchHref}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {language === "es"
                                ? "Abrir en YouTube ↗"
                                : "Open on YouTube ↗"}
                        </a>
                    </section>
                )}
            </div>
        </details>
    );
}
"use client";

import { useState, useEffect, useRef } from "react";
import { RotateCcw, ExternalLink, Play, Clock } from "lucide-react";

type YouTubeClipPlayerProps = {
  videoId: string;
  videoStart?: number;
  videoEnd?: number;
  videoTitle: string;
  language: "es" | "en";
  entryId: string;
  isParentOpen?: boolean;
};

export default function YouTubeClipPlayer({
  videoId,
  videoStart,
  videoEnd,
  videoTitle,
  language,
  entryId: _entryId,
  isParentOpen,
}: YouTubeClipPlayerProps) {
  const isEn = language === "en";
  const [isPlaying, setIsPlaying] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [posterSrc, setPosterSrc] = useState(
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  );
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const formatTimestamp = (seconds?: number) => {
    if (seconds === undefined) return "";
    const totalSecs = Math.floor(seconds);
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const durationSec =
    videoStart !== undefined && videoEnd !== undefined
      ? Math.round((videoEnd - videoStart) * 10) / 10
      : undefined;

  // Handle auto-stop on accordion close
  useEffect(() => {
    if (isParentOpen === false && isPlaying) {
      setIsPlaying(false);
      setIsAtEnd(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    }
  }, [isParentOpen, isPlaying]);

  // Handle timer for videoEnd to trigger the replay button state
  useEffect(() => {
    if (isPlaying && durationSec && durationSec > 0) {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setIsAtEnd(true);
      }, durationSec * 1000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, durationSec, replayKey]);

  const handlePlay = () => {
    setIsAtEnd(false);
    setIsPlaying(true);
  };

  const handleReplay = () => {
    setIsAtEnd(false);
    setIsPlaying(true);
    setReplayKey((k) => k + 1);
  };

  const startInt = videoStart !== undefined ? Math.floor(videoStart) : 0;
  const endInt = videoEnd !== undefined ? Math.ceil(videoEnd) : undefined;

  const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    videoId
  )}?autoplay=1&start=${startInt}${endInt ? `&end=${endInt}` : ""}&rel=0&modestbranding=1&playsinline=1`;

  const watchHref = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}${videoStart !== undefined ? `&t=${Math.floor(videoStart)}s` : ""
    }`;

  return (
    <div className="guide-block block-video">
      <div className="block-header">
        <span className="block-icon video-icon">
          <Play size={14} fill="currentColor" />
        </span>
        <h4>{isEn ? "Video Clip Breakdown" : "Vídeo explicativo del patrón"}</h4>
        {videoStart !== undefined && (
          <span className="video-timestamp-badge">
            <Clock size={11} className="inline mr-1" />
            {videoEnd !== undefined
              ? `${formatTimestamp(videoStart)} – ${formatTimestamp(videoEnd)}${durationSec ? ` (${durationSec}s)` : ""
              }`
              : isEn
                ? `Starts at ${formatTimestamp(videoStart)}`
                : `Empieza en ${formatTimestamp(videoStart)}`}
          </span>
        )}
      </div>

      <div className="video-frame-container">
        {/* Underlay Poster (prevents any black flash during loading) */}
        <img
          src={posterSrc}
          alt={videoTitle}
          onError={() => {
            if (!posterSrc.includes("hqdefault")) {
              setPosterSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
            }
          }}
          className="video-underlay-img"
          loading="lazy"
        />

        {!isPlaying ? (
          /* Instant Thumbnail Facade with Play Button - Zero Black Screen */
          <div
            className="video-facade"
            onClick={handlePlay}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handlePlay();
            }}
            aria-label={isEn ? "Play video clip" : "Reproducir clip de vídeo"}
          >
            <div className="video-facade-overlay">
              <div
                className="video-play-btn-circle"
                title={isEn ? "Play clip" : "Reproducir clip"}
              >
                <Play
                  size={24}
                  className="video-play-triangle"
                  fill="currentColor"
                />
              </div>

              <div className="video-facade-bottom-info">
                <span className="video-facade-badge">
                  <Play size={11} fill="currentColor" />
                  <span>{isEn ? "Click to play clip" : "Click para ver clip"}</span>
                </span>
                {videoStart !== undefined && (
                  <span className="video-facade-time">
                    {formatTimestamp(videoStart)}{" "}
                    {videoEnd !== undefined
                      ? `– ${formatTimestamp(videoEnd)}`
                      : ""}
                  </span>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Active Playing Iframe */
          <iframe
            key={replayKey}
            src={embedUrl}
            title={videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="video-iframe"
          />
        )}
      </div>

      <div className="video-footer">
        <button
          type="button"
          onClick={handleReplay}
          className={`video-replay-btn ${isAtEnd ? "is-ended" : ""}`}
          title={
            isEn
              ? "Replay video from clip start"
              : "Volver a ver el clip desde el inicio"
          }
        >
          <RotateCcw size={14} />
          <span>
            {isEn ? "Watch again" : "Volver a ver"}
            {videoStart !== undefined && videoEnd !== undefined
              ? ` (${formatTimestamp(videoStart)} - ${formatTimestamp(videoEnd)})`
              : ""}
          </span>
        </button>

        <a
          href={watchHref}
          target="_blank"
          rel="noopener noreferrer"
          className="youtube-direct-link"
        >
          <ExternalLink size={14} />
          <span>{isEn ? "Open on YouTube" : "Abrir clip en YouTube"}</span>
        </a>
      </div>
    </div>
  );
}

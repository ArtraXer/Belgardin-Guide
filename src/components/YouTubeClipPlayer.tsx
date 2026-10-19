"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { RotateCcw, ExternalLink, Play } from "lucide-react";

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          videoId?: string;
          playerVars?: Record<string, any>;
          events?: {
            onReady?: (event: { target: any }) => void;
            onStateChange?: (event: { data: number; target: any }) => void;
            onError?: (event: { data: number }) => void;
          };
        }
      ) => any;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
    __ytApiLoadingPromise?: Promise<void>;
  }
}

function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (window.YT && window.YT.Player) {
    return Promise.resolve();
  }

  if (window.__ytApiLoadingPromise) {
    return window.__ytApiLoadingPromise;
  }

  window.__ytApiLoadingPromise = new Promise<void>((resolve) => {
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }

    const previousOnReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previousOnReady) {
        try {
          previousOnReady();
        } catch (e) {
          console.error(e);
        }
      }
      resolve();
    };

    const interval = setInterval(() => {
      if (window.YT && window.YT.Player) {
        clearInterval(interval);
        resolve();
      }
    }, 100);
  });

  return window.__ytApiLoadingPromise;
}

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
  entryId,
  isParentOpen,
}: YouTubeClipPlayerProps) {
  const isEn = language === "en";
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const wasEndedRef = useRef<boolean>(false);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const [fallbackKey, setFallbackKey] = useState(0);

  const formatTimestamp = (seconds?: number) => {
    if (seconds === undefined) return "";
    const totalSecs = Math.floor(seconds);
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const clearTracking = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startTracking = useCallback(() => {
    clearTracking();
    intervalRef.current = setInterval(() => {
      const player = playerRef.current;
      if (!player || typeof player.getCurrentTime !== "function") return;

      const currentTime = player.getCurrentTime();

      // If video reaches or passes videoEnd
      if (videoEnd !== undefined && currentTime >= videoEnd) {
        clearTracking();
        wasEndedRef.current = true;
        setIsAtEnd(true);
        setIsPlaying(false);
        player.pauseVideo();
      }
    }, 100);
  }, [videoEnd]);

  useEffect(() => {
    let isCancelled = false;
    let fallbackTimeout: NodeJS.Timeout;

    fallbackTimeout = setTimeout(() => {
      if (!isReady && !isCancelled) {
        setUseFallback(true);
      }
    }, 4000);

    loadYouTubeApi()
      .then(() => {
        if (isCancelled || !containerRef.current || !window.YT) return;

        containerRef.current.innerHTML = "";

        const mountPoint = document.createElement("div");
        mountPoint.id = `yt-player-${entryId}`;
        containerRef.current.appendChild(mountPoint);

        const playerVars: Record<string, any> = {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          enablejsapi: 1,
        };

        if (typeof window !== "undefined") {
          playerVars.origin = window.location.origin;
        }
        if (videoStart !== undefined) {
          playerVars.start = Math.floor(videoStart);
        }
        if (videoEnd !== undefined) {
          playerVars.end = Math.ceil(videoEnd);
        }

        const player = new window.YT.Player(mountPoint.id, {
          videoId,
          playerVars,
          events: {
            onReady: (event: any) => {
              if (isCancelled) return;
              playerRef.current = event.target;
              if (videoStart !== undefined && videoStart % 1 !== 0) {
                event.target.seekTo(videoStart, true);
              }
              setIsReady(true);
              clearTimeout(fallbackTimeout);
            },
            onStateChange: (event: any) => {
              if (isCancelled) return;
              const state = event.data;

              // 0: ENDED
              if (state === window.YT?.PlayerState.ENDED) {
                wasEndedRef.current = true;
                setIsAtEnd(true);
                setIsPlaying(false);
                clearTracking();
              }
              // 3: BUFFERING (intercept replay buffering immediately)
              else if (state === window.YT?.PlayerState.BUFFERING) {
                if (wasEndedRef.current && videoStart !== undefined) {
                  wasEndedRef.current = false;
                  event.target.seekTo(videoStart, true);
                }
              }
              // 1: PLAYING
              else if (state === window.YT?.PlayerState.PLAYING) {
                setIsPlaying(true);
                const currentTime = event.target.getCurrentTime();
                const seekTolerance = 2.0;
                const shouldReset =
                  wasEndedRef.current ||
                  (videoStart !== undefined && currentTime < videoStart - seekTolerance) ||
                  (videoEnd !== undefined && currentTime >= videoEnd);

                if (shouldReset && videoStart !== undefined) {
                  wasEndedRef.current = false;
                  event.target.seekTo(videoStart, true);
                } else {
                  wasEndedRef.current = false;
                }

                setIsAtEnd(false);
                startTracking();
              }
              // 2: PAUSED
              else if (state === window.YT?.PlayerState.PAUSED) {
                setIsPlaying(false);
                clearTracking();
              }
            },
            onError: () => {
              if (!isCancelled) {
                setUseFallback(true);
              }
            },
          },
        });
      })
      .catch(() => {
        if (!isCancelled) {
          setUseFallback(true);
        }
      });

    return () => {
      isCancelled = true;
      clearTimeout(fallbackTimeout);
      clearTracking();
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (e) {
          // ignore
        }
        playerRef.current = null;
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [videoId, videoStart, videoEnd, entryId, startTracking]);

  // Pause video if parent accordion collapses
  useEffect(() => {
    if (isParentOpen === false && playerRef.current && isPlaying) {
      try {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
        clearTracking();
      } catch (e) {
        // ignore
      }
    }
  }, [isParentOpen, isPlaying]);

  const handleReplay = () => {
    if (useFallback || !playerRef.current) {
      setFallbackKey((k) => k + 1);
      return;
    }

    wasEndedRef.current = false;
    setIsAtEnd(false);
    if (videoStart !== undefined) {
      playerRef.current.seekTo(videoStart, true);
    } else {
      playerRef.current.seekTo(0, true);
    }
    playerRef.current.playVideo();
  };

  const watchHref = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}${
    videoStart !== undefined ? `&t=${Math.floor(videoStart)}s` : ""
  }`;

  const durationSec =
    videoStart !== undefined && videoEnd !== undefined
      ? Math.round((videoEnd - videoStart) * 10) / 10
      : undefined;

  const fallbackParams = new URLSearchParams();
  if (videoStart !== undefined) fallbackParams.set("start", String(Math.floor(videoStart)));
  if (videoEnd !== undefined) fallbackParams.set("end", String(Math.ceil(videoEnd)));
  if (fallbackKey > 0) fallbackParams.set("autoplay", "1");
  const fallbackSrc = `https://www.youtube.com/embed/${encodeURIComponent(
    videoId
  )}?${fallbackParams.toString()}`;

  return (
    <div className="guide-block block-video">
      <div className="block-header">
        <span className="block-icon video-icon">
          <Play size={15} />
        </span>
        <h4>{isEn ? "Video Clip Breakdown" : "Vídeo explicativo del patrón"}</h4>
        {videoStart !== undefined && (
          <span className="video-timestamp-badge">
            {videoEnd !== undefined
              ? `${formatTimestamp(videoStart)} – ${formatTimestamp(videoEnd)}${
                  durationSec ? ` (${durationSec}s)` : ""
                }`
              : isEn
              ? `Starts at ${formatTimestamp(videoStart)}`
              : `Empieza en ${formatTimestamp(videoStart)}`}
          </span>
        )}
      </div>

      <div className="video-frame-container">
        {useFallback ? (
          <iframe
            key={fallbackKey}
            src={fallbackSrc}
            title={videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="video-iframe"
          />
        ) : (
          <div ref={containerRef} className="video-mount-wrapper" />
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
          <span>
            {isEn
              ? "Open timestamp on YouTube"
              : "Abrir clip en YouTube con marca de tiempo"}
          </span>
        </a>
      </div>
    </div>
  );
}

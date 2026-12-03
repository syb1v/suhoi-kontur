"use client";
import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster?: string | null;
  label?: string;
  className?: string;
};

export function MutedLoopVideo({ src, poster, label, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      return;
    }
    el.muted = true;
    const play = el.play();
    if (play && typeof play.catch === "function") {
      play.catch(() => {
        /* autoplay fallback handled by poster */
      });
    }
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster ?? undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label ?? "Видео процесса работ на объекте"}
    />
  );
}

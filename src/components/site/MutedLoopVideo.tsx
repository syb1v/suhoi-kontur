"use client";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster?: string | null;
  label?: string;
  className?: string;
  priority?: boolean;
};

export function MutedLoopVideo({ src, poster, label, className = "", priority = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(priority);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (el.src) {
            el.muted = true;
            const p = el.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
          }
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !shouldLoad) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;
    const p = el.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, [shouldLoad, src]);

  return (
    <video
      ref={ref}
      className={className}
      src={shouldLoad ? src : undefined}
      poster={poster ?? undefined}
      muted
      loop
      playsInline
      preload={priority ? "metadata" : "none"}
      aria-label={label ?? "Видео процесса работ на объекте"}
    />
  );
}

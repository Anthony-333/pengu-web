"use client";

import { useEffect, useRef } from "react";

/**
 * A phone clip that plays from the start each time it scrolls into view and
 * pauses when it leaves, so a post with several demos only downloads the ones
 * a reader reaches. Feature clips play once and hold on their last frame (the
 * static screen underneath); the app tour loops. Reduced motion hides it.
 */
export function DemoVideo({ src, label, loop = false }: { src: string; label: string; loop?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.preload = "auto";
          v.currentTime = 0;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      muted
      playsInline
      loop={loop}
      preload="none"
      poster={`/video/${src}-poster.jpg`}
      aria-label={label}
    >
      <source src={`/video/${src}.webm`} type="video/webm" />
      <source src={`/video/${src}.mp4`} type="video/mp4" />
    </video>
  );
}

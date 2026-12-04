"use client";

import { useEffect, useRef } from "react";

type AmbientVideoProps = {
  src: string;
  className: string;
  poster?: string;
};

export default function AmbientVideo({
  src,
  className,
  poster,
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }

      void video.play().catch(() => {
        // Se o navegador bloquear autoplay, o poster/imagem de fundo permanece visÃ­vel.
      });
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);

    return () => {
      motionPreference.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
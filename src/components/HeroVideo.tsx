import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type HeroVideoProps = {
  /** Film file. Without it the poster alone fills the hero. */
  src?: string | undefined;
  poster: string;
};

/**
 * Full-bleed background film. The poster is the first frame, so nothing shifts when
 * the film starts. It never starts for visitors who prefer reduced motion or who are
 * saving data, it rests while off screen, and it can always be paused.
 */
export function HeroVideo({ src, poster }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
    if (reducedMotion || saveData) {
      pausedByVisitor.current = true;
      return;
    }

    const start = () => {
      video.play().catch(() => {
        // Autoplay was blocked: the poster stays and the button lets the visitor start it.
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      start();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!pausedByVisitor.current) start();
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedByVisitor.current = false;
      video.play().catch(() => {});
    } else {
      pausedByVisitor.current = true;
      video.pause();
    }
  };

  return (
    <>
      <div aria-hidden="true" className="hero-zoom absolute inset-0 -z-20">
        <img
          src={poster}
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
        {src ? (
          <video
            ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          disablePictureInPicture
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}
      </div>
      {src ? (
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar video" : "Reproducir video"}
        className="absolute bottom-5 right-5 z-10 inline-flex size-12 items-center justify-center rounded-full border border-primary-foreground/50 bg-primary/60 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary sm:bottom-8 sm:right-8"
      >
        {playing ? (
          <Pause aria-hidden="true" className="size-4" />
        ) : (
          <Play aria-hidden="true" className="size-4" />
        )}
      </button>
      ) : null}
    </>
  );
}

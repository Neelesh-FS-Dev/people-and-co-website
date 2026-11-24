import { useEffect, useRef, useState } from 'react';
import { reel } from '../content';

interface Props {
  className?: string;
}

/**
 * Muted looping reel. Plays only while on screen, pauses off-screen, and keeps the
 * poster frame for reduced-motion users. Audio is stripped at build time.
 */
export default function ReelCard({ className = '' }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [canPlay, setCanPlay] = useState(true);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCanPlay(false);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !paused) void el.play().catch(() => setCanPlay(false));
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [paused]);

  return (
    <figure className={`reel ${className}`.trim()}>
      <div className="reel__frame">
        {canPlay ? (
          <>
          <img className="reel__poster" src={reel.poster} alt="" aria-hidden="true" width={720} height={1280} />
          <video
            ref={video}
            src={reel.video}
            poster={reel.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={reel.alt}
          />
          </>
        ) : (
          <img src={reel.poster} alt={reel.alt} width={720} height={1280} />
        )}
      </div>
      {canPlay && (
        <button
          type="button"
          className="reel__toggle"
          aria-pressed={paused}
          onClick={() => {
            setPaused((p) => {
              const next = !p;
              if (next) video.current?.pause();
              else void video.current?.play();
              return next;
            });
          }}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      )}
    </figure>
  );
}

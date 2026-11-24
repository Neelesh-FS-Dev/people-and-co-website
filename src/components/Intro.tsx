import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { img } from '../content';
import { setSession } from '../lib/storage';

export const INTRO_KEY = 'pco-intro-seen';

interface Props {
  onDone: () => void;
}

/**
 * Short arch-mask entrance. Shown once per session; skipped entirely for
 * reduced motion. Never blocks content: the page underneath is already rendered.
 */
export default function Intro({ onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const skipBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setSession(INTRO_KEY, '1');
      onDone();
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set('.intro__mask', { clipPath: 'inset(58% 43% 0% 43% round 50% 50% 0 0)' });
      const tl = gsap.timeline({ onComplete: finish });
      tl.from('.intro__mark', { opacity: 0, y: 14, duration: 0.7, ease: 'power2.out' })
        .to({}, { duration: 0.35 })
        .to('.intro__mask', {
          clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'power3.inOut',
        })
        .to('.intro__veil', { opacity: 0, duration: 0.5, ease: 'power1.out' }, '-=0.5')
        .to(root.current, { opacity: 0, duration: 0.4, ease: 'power1.out' });
    }, root);

    skipBtn.current?.focus();
    return () => ctx.revert();
  }, [onDone]);

  return (
    <div ref={root} className="intro" role="dialog" aria-modal="true" aria-label="Welcome to People & Co">
      <div className="intro__mask" aria-hidden="true">
        <img {...img('canopy', '100vw')} alt="" fetchPriority="high" />
      </div>
      <div className="intro__veil" />
      <p className="intro__mark">People &amp; Co</p>
      <button
        ref={skipBtn}
        type="button"
        className="intro__skip"
        onClick={() => {
          gsap.killTweensOf('*');
          setSession(INTRO_KEY, '1');
          onDone();
        }}
      >
        Skip intro
      </button>
    </div>
  );
}

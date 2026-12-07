import React, { useEffect, useState } from 'react';
import { BrandLogo } from '../../assets/BrandMark';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';

const SESSION_KEY = 'bakeology_welcomed_v1';

/**
 * Fast, editorial first-visit welcome curtain for BAKEOLOGY.
 * Plays once per browser session (~1.7s) and exits smoothly to reveal the hero.
 */
export const WelcomeLoader: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].loader;
  const [phase, setPhase] = useState<'enter' | 'ready' | 'exit' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    try {
      return window.sessionStorage.getItem(SESSION_KEY) ? 'done' : 'enter';
    } catch {
      return 'enter';
    }
  });

  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (phase === 'done') return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setPhase('done');
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const readyTimer = window.setTimeout(() => setPhase('ready'), 40);

    // Smooth fast counter 0 -> 100 over ~1250ms
    const start = performance.now();
    const duration = 1250;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));
      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
      document.body.style.overflow = '';
    }, 1350);

    const doneTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setPhase('done');
    }, 2050);

    return () => {
      window.clearTimeout(readyTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'done') return null;

  const isRevealed = phase === 'ready' || phase === 'exit';
  const isExiting = phase === 'exit';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-ivory px-6 text-espresso"
      style={{
        transform: isExiting ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        transition: 'transform 700ms cubic-bezier(0.76, 0, 0.24, 1)',
      }}
      aria-label="Welcome to BAKEOLOGY"
      role="status"
    >
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 50% 48%, rgba(201,155,104,0.16) 0%, rgba(245,235,221,0) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Architectural hairline frame */}
      <div
        className="pointer-events-none absolute inset-4 border border-caramel-gold/30 sm:inset-8"
        aria-hidden="true"
      />

      {/* Center Crest & Welcome Copy */}
      <div className="relative flex flex-col items-center text-center">
        <div
          style={{
            opacity: isRevealed ? 1 : 0,
            transform: isRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
            transition: 'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <BrandLogo layout="stacked" className="h-24 w-auto sm:h-28" />
        </div>

        {/* Expanding Croissant Gold rule */}
        <div
          className="my-6 h-px w-28 bg-caramel-gold"
          style={{
            transform: isRevealed ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 180ms',
          }}
          aria-hidden="true"
        />

        <p
          className="text-[11px] font-semibold uppercase tracking-[0.28em] text-caramel"
          style={{
            opacity: isRevealed ? 1 : 0,
            transform: isRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
            transition: 'opacity 600ms ease 260ms, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) 260ms',
          }}
        >
          {t.eyebrow}
        </p>

        <p
          className="mt-2 font-serif text-xl italic text-olive-deep sm:text-2xl"
          style={{
            opacity: isRevealed ? 1 : 0,
            transform: isRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
            transition: 'opacity 600ms ease 360ms, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) 360ms',
          }}
        >
          {t.welcome}
        </p>
      </div>

      {/* Bottom Progress Bar & Counter */}
      <div className="absolute inset-x-8 bottom-8 mx-auto max-w-md sm:inset-x-12 sm:bottom-12">
        <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-espresso-muted">
          <span>{t.edition}</span>
          <span className="font-serif text-sm tabular-nums text-caramel">
            {String(percent).padStart(2, '0')}%
          </span>
        </div>
        <div className="h-[2px] w-full bg-caramel/20">
          <div
            className="h-full bg-caramel-gold transition-[width] duration-100 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

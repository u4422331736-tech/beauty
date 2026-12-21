import React from 'react';

interface SnowCappedTextProps {
  text: string;
  enabled?: boolean;
  mode?: 'brand' | 'heading';
}

const SKIP_DIACRITIC_CAPS = new Set(['Й', 'Ї', 'Ё', 'Ś', 'Ć', 'Ź', 'Ż', 'Ń', 'Ó']);

function isUpperLetter(ch: string): boolean {
  return ch !== ch.toLowerCase() && ch === ch.toUpperCase();
}

const SnowCapSvg: React.FC<{ variant: number; className?: string }> = ({
  variant,
  className = '',
}) => {
  const v = ((variant % 3) + 3) % 3;

  if (v === 0) {
    // Plump organic snowdrift pillow with soft icy drip on right
    return (
      <svg
        viewBox="0 0 44 20"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-visible ${className}`}
      >
        <path
          d="M3 13.5C2.5 9.2 7.2 4.5 14.5 4.2C18.8 4 21.2 1.8 26.5 2.4C33.4 3.2 40.5 7.4 40.8 12.6C41 15.8 38.4 17.6 35.4 16.4C33.6 15.6 33.4 18.6 31.2 18.6C29 18.6 28.8 14.8 25.4 14.8C21.5 14.8 19.6 16.8 15.8 16.4C12.2 16 10.6 14 7.6 14.8C5.2 15.4 3.3 15.6 3 13.5Z"
          fill="#FFFFFF"
          stroke="#DDD2F8"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M11 7.2C15 5.4 22 4.8 29 6.2"
          stroke="#F4F0FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
    );
  }

  if (v === 1) {
    // Sculpted double-crest snow cap with delicate frost drop on left
    return (
      <svg
        viewBox="0 0 44 20"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-visible ${className}`}
      >
        <path
          d="M2.6 12.8C3.2 7.2 9.4 3 16.8 3.6C20.4 3.9 22.8 5.6 26.4 4.8C31.6 3.6 39.2 6.2 41 11.6C41.8 14.2 39.4 15.8 36.4 15.2C32.4 14.4 29.8 16.2 25.4 15.4C21.4 14.7 19.2 13.4 15.6 14.6C13 15.4 12.4 18.4 10.2 18.2C8.2 18 8.4 14.8 5.8 14.6C3.6 14.4 2.4 14.4 2.6 12.8Z"
          fill="#FFFFFF"
          stroke="#DDD2F8"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 7.4C13.2 5.4 18.2 5.8 21.8 7"
          stroke="#F4F0FF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Soft curved snow puff for elegant serif tops
  return (
    <svg
      viewBox="0 0 44 20"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      <path
        d="M3.4 13.2C4.2 8.2 10.8 3.2 21.6 2.8C31.8 2.4 39.6 7 40.4 12.4C40.9 15.2 38.4 16.2 35.2 15.2C31.6 14.2 28.4 16 23.6 15.6C19.6 15.2 17.8 17.6 15.4 17.4C13.2 17.2 13.2 14.4 9.6 14.6C6.4 14.8 3 15.4 3.4 13.2Z"
        fill="#FFFFFF"
        stroke="#DDD2F8"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 6.2C18.8 4.8 25.4 4.8 31 6.8"
        stroke="#F4F0FF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

const FrostGlint: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none animate-winter-twinkle ${className}`}
  >
    <path
      d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z"
      fill="#FFFFFF"
      stroke="#D5C2F5"
      strokeWidth="0.6"
    />
  </svg>
);

export const SnowCappedText: React.FC<SnowCappedTextProps> = ({
  text,
  enabled = true,
  mode = 'heading',
}) => {
  if (!enabled || !text) {
    return <>{text}</>;
  }

  let capCounter = 0;
  const tokens = text.split(/(\s+)/);

  return (
    <>
      {tokens.map((token, tokenIdx) => {
        if (/^\s+$/.test(token)) {
          return <React.Fragment key={`sp-${tokenIdx}`}>{token}</React.Fragment>;
        }

        const chars = Array.from(token);
        const upperCount = chars.filter(isUpperLetter).length;
        const isAllCapsWord = upperCount >= 2 && upperCount === chars.filter((c) => /[A-Za-zА-Яа-яІіЇїЄєҐґĄąĆćĘęŁłŃńÓóŚśŹźŻż]/.test(c)).length;

        return (
          <span key={`w-${tokenIdx}`} className="inline-block whitespace-nowrap">
            {chars.map((ch, charIdx) => {
              const isCap = isUpperLetter(ch);
              const skipDiacritic = SKIP_DIACRITIC_CAPS.has(ch);

              let shouldCap = false;
              if (mode === 'brand') {
                // On ALL-CAPS brand wordmark, rhythmically dress key letters so it looks sculptural & airy
                shouldCap =
                  isCap &&
                  !skipDiacritic &&
                  (charIdx === 0 || charIdx === chars.length - 1 || charIdx % 2 === 0);
              } else {
                // On editorial titles, cap every capital letter (and first letter of all-caps acronyms like SPF)
                shouldCap = isCap && !skipDiacritic && (!isAllCapsWord || charIdx === 0 || charIdx === chars.length - 1);
              }

              if (!shouldCap) {
                return <React.Fragment key={charIdx}>{ch}</React.Fragment>;
              }

              const variant = capCounter;
              const showGlint =
                (mode === 'brand' && (capCounter === 0 || capCounter === 3)) ||
                (mode === 'heading' && capCounter === 0);
              capCounter += 1;

              return (
                <span key={charIdx} className="relative inline-block">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 -top-[0.17em] w-[1.06em] h-[0.44em] z-10 drop-shadow-[0_1.5px_2px_rgba(79,49,115,0.28)]"
                  >
                    <SnowCapSvg variant={variant} className="w-full h-full" />
                  </span>
                  {showGlint && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -top-[0.34em] -right-[0.22em] w-[0.4em] h-[0.4em] z-20 drop-shadow-[0_0_4px_rgba(255,255,255,0.95)]"
                    >
                      <FrostGlint className="w-full h-full" />
                    </span>
                  )}
                  {ch}
                </span>
              );
            })}
          </span>
        );
      })}
    </>
  );
};

interface SnowflakeSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  isStar: boolean;
}

const SNOWFLAKES: SnowflakeSpec[] = [
  { id: 1, leftPct: 4, sizePx: 7, durationSec: 13, delaySec: -2, opacity: 0.72, isStar: false },
  { id: 2, leftPct: 9, sizePx: 12, durationSec: 17, delaySec: -9, opacity: 0.65, isStar: true },
  { id: 3, leftPct: 14, sizePx: 5, durationSec: 11, delaySec: -4, opacity: 0.55, isStar: false },
  { id: 4, leftPct: 20, sizePx: 8, durationSec: 15, delaySec: -11, opacity: 0.75, isStar: false },
  { id: 5, leftPct: 26, sizePx: 13, durationSec: 19, delaySec: -3, opacity: 0.6, isStar: true },
  { id: 6, leftPct: 31, sizePx: 6, durationSec: 12, delaySec: -7, opacity: 0.55, isStar: false },
  { id: 7, leftPct: 37, sizePx: 9, durationSec: 16, delaySec: -14, opacity: 0.7, isStar: false },
  { id: 8, leftPct: 43, sizePx: 11, durationSec: 18, delaySec: -5, opacity: 0.58, isStar: true },
  { id: 9, leftPct: 49, sizePx: 5, durationSec: 10.5, delaySec: -1, opacity: 0.62, isStar: false },
  { id: 10, leftPct: 55, sizePx: 8, durationSec: 14.5, delaySec: -8, opacity: 0.72, isStar: false },
  { id: 11, leftPct: 61, sizePx: 12, durationSec: 17.5, delaySec: -12, opacity: 0.62, isStar: true },
  { id: 12, leftPct: 67, sizePx: 6, durationSec: 12.5, delaySec: -6, opacity: 0.52, isStar: false },
  { id: 13, leftPct: 73, sizePx: 9, durationSec: 15.5, delaySec: -10, opacity: 0.76, isStar: false },
  { id: 14, leftPct: 79, sizePx: 13, durationSec: 20, delaySec: -2.5, opacity: 0.6, isStar: true },
  { id: 15, leftPct: 85, sizePx: 5, durationSec: 11.5, delaySec: -13, opacity: 0.58, isStar: false },
  { id: 16, leftPct: 91, sizePx: 8, durationSec: 14, delaySec: -4.5, opacity: 0.72, isStar: false },
  { id: 17, leftPct: 96, sizePx: 11, durationSec: 16.5, delaySec: -9.5, opacity: 0.62, isStar: true },
  { id: 18, leftPct: 17, sizePx: 6, durationSec: 13.5, delaySec: -15, opacity: 0.48, isStar: false },
  { id: 19, leftPct: 46, sizePx: 7, durationSec: 14.8, delaySec: -7.5, opacity: 0.55, isStar: false },
  { id: 20, leftPct: 70, sizePx: 6, durationSec: 13.2, delaySec: -1.5, opacity: 0.52, isStar: false },
];

export const WinterSnowfallOverlay: React.FC<{ enabled?: boolean }> = ({ enabled = true }) => {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="winter-snow-layer pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="winter-snowflake absolute -top-6"
          style={{
            left: `${flake.leftPct}%`,
            width: `${flake.sizePx}px`,
            height: `${flake.sizePx}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.durationSec}s`,
            animationDelay: `${flake.delaySec}s`,
          }}
        >
          {flake.isStar ? (
            <svg viewBox="0 0 20 20" fill="none" className="w-full h-full drop-shadow-[0_0_4px_rgba(255,255,255,0.9)]">
              <path
                d="M10 1.5V18.5M1.5 10H18.5M4 4L16 16M16 4L4 16"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="10" cy="10" r="2" fill="#FFFFFF" />
            </svg>
          ) : (
            <span className="block w-full h-full rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]" />
          )}
        </span>
      ))}
    </div>
  );
};

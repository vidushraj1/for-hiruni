import { useState, useRef, useEffect } from 'react';

const MAX_TAPS = 3;

const TAP_PROMPTS = [
  'Tap the gift 3 times to crack it open 🎁',
  'Ooh, it cracked! Tap again baba ✨',
  'Almost open! One last tap! 🎄💗',
  'Opening your surprise... ✨',
];

const BURST_PARTICLES = [
  { char: '✨', tx: '-95px', ty: '-105px', rot: '-25deg' },
  { char: '💗', tx: '95px', ty: '-100px', rot: '25deg' },
  { char: '⭐', tx: '-115px', ty: '-30px', rot: '-40deg' },
  { char: '🎄', tx: '115px', ty: '-35px', rot: '35deg' },
  { char: '✨', tx: '-75px', ty: '-135px', rot: '-15deg' },
  { char: '❤️', tx: '72px', ty: '-138px', rot: '20deg' },
  { char: '❄️', tx: '-105px', ty: '45px', rot: '-30deg' },
  { char: '❄️', tx: '105px', ty: '45px', rot: '30deg' },
  { char: '✨', tx: '0px', ty: '-150px', rot: '0deg' },
  { char: '💗', tx: '-42px', ty: '-120px', rot: '-18deg' },
  { char: '⭐', tx: '44px', ty: '-122px', rot: '18deg' },
  { char: '✨', tx: '0px', ty: '75px', rot: '10deg' },
];

export default function Step1GiftUnwrap({ onNext, onFirstTap }) {
  const [taps, setTaps] = useState(0);
  const [isBursting, setIsBursting] = useState(false);
  const [unwrapped, setUnwrapped] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleGiftTap = () => {
    if (isBursting || unwrapped) return;

    // Start background music immediately on first user gesture
    if (taps === 0) {
      onFirstTap?.();
    }

    const nextTap = taps + 1;
    setTaps(nextTap);

    if (nextTap >= MAX_TAPS) {
      setIsBursting(true);
      timerRef.current = setTimeout(() => {
        setUnwrapped(true);
      }, 850);
    }
  };

  return (
    <div className="xmas-card xmas-gift-card">
      <p className="xmas-eyebrow">December 25, 2026 • Our First Christmas</p>

      {!unwrapped ? (
        <>
          <h1 className="xmas-title">Remember my P.P.S., Baba? 😉✨</h1>
          <p className="xmas-subtext">
            I told you I was already thinking about what the next website would be for...
          </p>

          <button
            type="button"
            className={`xmas-gift-stage stage-${taps} ${isBursting ? 'is-bursting' : ''}`}
            onClick={handleGiftTap}
            disabled={isBursting}
            aria-label={`Tap to unwrap your Christmas gift (${taps} of ${MAX_TAPS} taps)`}
          >
            {/* Expanding golden aura behind the gift */}
            <div className="xmas-gift-glow" aria-hidden="true" />

            {/* Light rays escaping from inside the cracked box */}
            {taps >= 1 && (
              <div className={`xmas-light-beams level-${taps}`} aria-hidden="true">
                <span className="xmas-ray ray-1" />
                <span className="xmas-ray ray-2" />
                <span className="xmas-ray ray-3" />
              </div>
            )}

            {/* Mini sparkle pop on taps 1 & 2, full explosion on tap 3 */}
            {taps > 0 && (
              <div key={`spark-${taps}`} className="xmas-burst-layer" aria-hidden="true">
                {(isBursting ? BURST_PARTICLES : BURST_PARTICLES.slice(0, 5)).map((p, idx) => (
                  <span
                    key={idx}
                    className={`xmas-burst-particle ${isBursting ? 'full' : 'mini'}`}
                    style={{
                      '--tx': p.tx,
                      '--ty': p.ty,
                      '--rot': p.rot,
                    }}
                  >
                    {p.char}
                  </span>
                ))}
              </div>
            )}

            {/* Keyed wrapper re-triggers the physical shake animation on every tap */}
            <div key={`box-${taps}`} className={`xmas-gift-box stage-${taps}`}>
              <div className="xmas-gift-lid">
                <span className="xmas-gift-bow" aria-hidden="true">🎀</span>
                <div className="xmas-lid-ribbon" />
              </div>

              <div className="xmas-gift-body">
                <div className="xmas-gift-inner-glow" />
                <div className="xmas-gift-ribbon-v" />
                <div className="xmas-gift-ribbon-h" />

                {/* Glowing golden cracks drawn across the gift box as she taps */}
                {taps >= 1 && (
                  <svg
                    viewBox="0 0 120 96"
                    className="xmas-crack-svg"
                    aria-hidden="true"
                  >
                    {/* Tap 1: First main crack from top-center */}
                    <path
                      d="M60 0 L52 24 L65 44 L50 66"
                      className="xmas-crack-line crack-1"
                    />
                    {/* Tap 2+: Deep branching cracks across both sides */}
                    {taps >= 2 && (
                      <>
                        <path
                          d="M52 24 L26 36 L14 56"
                          className="xmas-crack-line crack-2"
                        />
                        <path
                          d="M65 44 L94 34 L110 52"
                          className="xmas-crack-line crack-3"
                        />
                        <path
                          d="M50 66 L64 82 L58 96"
                          className="xmas-crack-line crack-4"
                        />
                      </>
                    )}
                  </svg>
                )}
              </div>
            </div>

            {/* 3-tap progress dots */}
            <div className="xmas-tap-meter" aria-hidden="true">
              {Array.from({ length: MAX_TAPS }).map((_, i) => (
                <span key={i} className={`xmas-tap-pip ${i < taps ? 'filled' : ''}`} />
              ))}
            </div>

            <span className="xmas-tap-hint">
              {TAP_PROMPTS[Math.min(taps, MAX_TAPS)]}
            </span>
          </button>
        </>
      ) : (
        <div className="xmas-unwrap-reveal">
          <div className="xmas-sparkle-burst" aria-hidden="true">
            ✨ 🎄 💗 ✨
          </div>
          <h1 className="xmas-title">Merry First Christmas, Hiruni ❤️</h1>
          <p className="xmas-subtext">
            To my BABA, my Thangakutty, my Ellie — I built a little Christmas world just for the two of us.
          </p>
          <p className="xmas-cross-mini" aria-hidden="true">✝</p>
          <button type="button" className="xmas-btn-primary" onClick={onNext}>
            Open Our Story ✨ ➔
          </button>
        </div>
      )}
    </div>
  );
}

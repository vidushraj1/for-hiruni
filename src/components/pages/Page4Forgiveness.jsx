import { useState, useRef } from 'react';

const NO_TEXTS = [
  'No...',
  'Are you sure? 🥺',
  'Really sure?',
  'Think again...',
  'Please? 🥺',
  'Just once? 💗',
];

export default function Page4Forgiveness({ onYes, track }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noIndex, setNoIndex] = useState(0);
  const attemptRef = useRef(0);

  const dodge = () => {
    attemptRef.current += 1;
    const nx = (Math.random() - 0.5) * 140;
    // Dodge sideways/downward so the No button never overlaps the Yes button
    const ny = 6 + Math.random() * 48;
    setNoPos({ x: nx, y: ny });
    setNoIndex((prev) => (prev + 1) % NO_TEXTS.length);
    return attemptRef.current;
  };

  const handleNoPointerEnter = (e) => {
    if (e.pointerType !== 'mouse') return;
    const n = dodge();
    track?.(
      'hovered over No',
      `She moved toward No (attempt ${n})`,
      'Page 4'
    );
  };

  const handleNoClick = () => {
    const n = dodge();
    track?.(
      `clicked No 😔 (attempt ${n})`,
      `She pressed No for the ${n}th time`,
      'Page 4'
    );
  };

  return (
    <div className="page">
      <h2 className="forgive-question">Do you forgive me? 🤍</h2>
      <p className="forgive-promise">
        &ldquo;I promise I&rsquo;ll spend every day being worthy of it.&rdquo;
      </p>
      <div className="forgive-buttons">
        <button type="button" className="btn-yes" onClick={onYes}>
          Yes, I forgive you 💗
        </button>
        <button
          type="button"
          className="btn-no"
          onClick={handleNoClick}
          onPointerEnter={handleNoPointerEnter}
          style={{
            transform: `translate(${noPos.x}px, ${noPos.y}px)`,
          }}
        >
          {NO_TEXTS[noIndex]}
        </button>
      </div>
    </div>
  );
}
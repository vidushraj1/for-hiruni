import { useState } from 'react';
import { TIMELINE_MILESTONES } from '../../data/christmasMemories';

export default function Step2Timeline({ onNext, onBack }) {
  const [revealedCount, setRevealedCount] = useState(1);
  const allRevealed = revealedCount >= TIMELINE_MILESTONES.length;

  const handleRevealNext = () => {
    if (!allRevealed) {
      setRevealedCount((c) => Math.min(TIMELINE_MILESTONES.length, c + 1));
    }
  };

  return (
    <div className="xmas-card">
      <p className="xmas-eyebrow">Chapter 1 • 2026 With You</p>
      <h1 className="xmas-title">How 2026 Brought Us Here ✨</h1>
      <p className="xmas-subtext">
        Tap below to walk through the moments God used to bring us to this Christmas.
      </p>

      <div className="xmas-timeline">
        {TIMELINE_MILESTONES.slice(0, revealedCount).map((item) => (
          <div key={item.id} className="xmas-timeline-item">
            <div className="xmas-timeline-badge" aria-hidden="true">
              {item.badge}
            </div>
            <div className="xmas-timeline-body">
              <span className="xmas-timeline-date">{item.date}</span>
              <h2 className="xmas-timeline-heading">{item.title}</h2>
              <p className="xmas-timeline-text">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="xmas-step-actions">
        <button type="button" className="xmas-btn-back" onClick={onBack}>
          ← Back
        </button>
        {!allRevealed ? (
          <button
            type="button"
            className="xmas-btn-primary"
            onClick={handleRevealNext}
          >
            Next Memory ({revealedCount}/{TIMELINE_MILESTONES.length}) ✨
          </button>
        ) : (
          <button type="button" className="xmas-btn-primary" onClick={onNext}>
            Light Our Tree 🎄 ➔
          </button>
        )}
      </div>
    </div>
  );
}

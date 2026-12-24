import { useState } from 'react';
import { CHRISTMAS_MEMORIES } from '../../data/christmasMemories';
import MediaFrame from './MediaFrame';

export default function Step3MemoryTree({ onNext, onBack, onOpenMemory }) {
  const [openedIds, setOpenedIds] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const total = CHRISTMAS_MEMORIES.length;
  const allOpened = openedIds.length === total;
  const activeMemory = activeIndex !== null ? CHRISTMAS_MEMORIES[activeIndex] : null;

  const openAtIndex = (index) => {
    const memory = CHRISTMAS_MEMORIES[index];
    setActiveIndex(index);
    setOpenedIds((prev) => (prev.includes(memory.id) ? prev : [...prev, memory.id]));
    onOpenMemory?.(memory);
  };

  const handlePrevMemory = () => {
    if (activeIndex === null) return;
    const prevIdx = (activeIndex - 1 + total) % total;
    openAtIndex(prevIdx);
  };

  const handleNextMemory = () => {
    if (activeIndex === null) return;
    const nextIdx = (activeIndex + 1) % total;
    openAtIndex(nextIdx);
  };

  return (
    <div className="xmas-card">
      <p className="xmas-eyebrow">Chapter 2 • 7 Moments Together</p>
      <h1 className="xmas-title">Our Tree of 7 Memories 🎄</h1>
      <p className="xmas-subtext">
        Tap each glowing ornament to unwrap one of our favourite memories together.
      </p>

      <div className={`xmas-progress-pill ${allOpened ? 'complete' : ''}`}>
        {allOpened
          ? '⭐ All 7 memories lit up! Our tree is glowing!'
          : `Opened ${openedIds.length} of ${total} ornaments ✨`}
      </div>

      {/* Interactive SVG Christmas Tree + 7 Clickable Ornaments */}
      <div className="xmas-tree-stage">
        <svg
          viewBox="0 0 240 280"
          className="xmas-tree-svg"
          aria-hidden="true"
        >
          {/* Star Glow */}
          <circle
            cx="120"
            cy="26"
            r={allOpened ? '24' : '14'}
            fill={allOpened ? 'rgba(253, 224, 71, 0.35)' : 'rgba(243, 207, 122, 0.14)'}
          />
          {/* Top Star */}
          <polygon
            points="120,10 125,21 137,22 128,30 130,42 120,36 110,42 112,30 103,22 115,21"
            fill={allOpened ? '#FDE047' : '#D4AF37'}
            className={allOpened ? 'xmas-star-lit' : ''}
          />
          {/* Tree Layers */}
          <polygon points="120,38 68,108 172,108" fill="#14532D" />
          <polygon points="120,76 50,162 190,162" fill="#166534" />
          <polygon points="120,118 32,226 208,226" fill="#15803D" />
          {/* Soft Gold Garland Curves */}
          <path
            d="M84,92 Q120,106 156,92"
            fill="none"
            stroke="rgba(243, 207, 122, 0.55)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M66,144 Q120,162 174,144"
            fill="none"
            stroke="rgba(243, 207, 122, 0.55)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M48,200 Q120,222 192,200"
            fill="none"
            stroke="rgba(243, 207, 122, 0.55)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          {/* Trunk */}
          <rect x="106" y="226" width="28" height="36" rx="6" fill="#6D3B22" />
          {/* Snow Ground */}
          <ellipse cx="120" cy="264" rx="76" ry="9" fill="rgba(255, 245, 248, 0.16)" />
        </svg>

        {CHRISTMAS_MEMORIES.map((mem, idx) => {
          const isLit = openedIds.includes(mem.id);
          return (
            <button
              key={mem.id}
              type="button"
              className={`xmas-ornament ${isLit ? 'lit' : ''}`}
              style={{
                left: `${mem.pos.x}%`,
                top: `${mem.pos.y}%`,
                '--ornament-color': mem.ornamentColor,
              }}
              onClick={() => openAtIndex(idx)}
              aria-label={`Open memory ${mem.id}: ${mem.title}`}
            >
              <span>{mem.id}</span>
            </button>
          );
        })}
      </div>

      <div className="xmas-step-actions">
        <button type="button" className="xmas-btn-back" onClick={onBack}>
          ← Back
        </button>
        <button type="button" className="xmas-btn-primary" onClick={onNext}>
          {allOpened ? 'Play Our Quiz 🎁 ➔' : 'Continue to Quiz ➔'}
        </button>
      </div>

      {/* Frosted Polaroid Memory Modal */}
      {activeMemory && (
        <div
          className="xmas-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeMemory.title}
          onClick={() => setActiveIndex(null)}
        >
          <div className="xmas-polaroid-modal" onClick={(e) => e.stopPropagation()}>
            <div className="xmas-modal-top">
              <span className="xmas-modal-date">
                {activeMemory.emoji} {activeMemory.date}
              </span>
              <button
                type="button"
                className="xmas-modal-close"
                onClick={() => setActiveIndex(null)}
                aria-label="Close memory"
              >
                ✕
              </button>
            </div>

            <MediaFrame key={activeMemory.id} memory={activeMemory} />

            <h2 className="xmas-modal-title">{activeMemory.title}</h2>
            <p className="xmas-modal-caption">{activeMemory.caption}</p>

            <div className="xmas-modal-nav">
              <button type="button" className="xmas-modal-nav-btn" onClick={handlePrevMemory}>
                ← Prev
              </button>
              <span className="xmas-modal-counter">
                {activeIndex + 1} / {total}
              </span>
              <button type="button" className="xmas-modal-nav-btn" onClick={handleNextMemory}>
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

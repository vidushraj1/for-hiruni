import { useState } from 'react';
import { WISH_PRESETS } from '../../data/christmasMemories';

export default function Step6WishFinale({
  quizScore,
  quizTotal,
  savedWish,
  onSubmitWish,
  onBack,
  onRevisitTree,
}) {
  const [selectedPreset, setSelectedPreset] = useState('');
  const [customWish, setCustomWish] = useState('');

  const activeWish = customWish.trim() || selectedPreset;

  const handlePresetClick = (label) => {
    setSelectedPreset(label);
    setCustomWish('');
  };

  const handleCustomChange = (e) => {
    const val = e.target.value;
    setCustomWish(val);
    if (val.trim()) setSelectedPreset('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeWish) {
      onSubmitWish(activeWish);
    }
  };

  if (savedWish) {
    return (
      <div className="xmas-card xmas-finale-card">
        <div className="xmas-finale-icons" aria-hidden="true">🎄 ✝ 💗</div>
        <h1 className="xmas-title">Merry Christmas, Mage Wifey ❤️</h1>
        <p className="xmas-subtext">
          Your Christmas wish just landed straight on my phone — consider it locked in! 🎅✨
        </p>

        <div className="xmas-keepsake-ticket">
          <div className="xmas-ticket-header">FIRST CHRISTMAS KEEPSAKE</div>
          <div className="xmas-ticket-row">
            <span>Celebrated</span>
            <strong>Dec 25, 2026</strong>
          </div>
          <div className="xmas-ticket-row">
            <span>Couple</span>
            <strong>Manny &amp; Ellie ❤️</strong>
          </div>
          {quizTotal > 0 && (
            <div className="xmas-ticket-row">
              <span>Us Quiz Score</span>
              <strong>
                {quizScore} / {quizTotal} ✨
              </strong>
            </div>
          )}
          <div className="xmas-ticket-row xmas-ticket-wish">
            <span>Baba&rsquo;s Wish</span>
            <strong>{savedWish}</strong>
          </div>
        </div>

        <p className="xmas-finale-blessing">
          May God bless us, guide us, and keep us smiling through 2027 and forever. God bless you,
          mage sudu manika. 🤍
        </p>

        <button type="button" className="xmas-btn-back xmas-revisit-btn" onClick={onRevisitTree}>
          🎄 Revisit Our 7 Memories
        </button>

        <p className="xmas-ps-note">
          P.S. Website #3 complete. Normal boyfriends send a Merry Christmas text — your Husband
          builds a whole Christmas tree. 😉✨
        </p>

        <p className="xmas-pps-tease">
          P.P.S. Don&rsquo;t get too comfortable... February isn&rsquo;t that far away, and Website #4 is already loading in my head. 🤫💗
        </p>
      </div>
    );
  }

  return (
    <form className="xmas-card" onSubmit={handleSubmit}>
      <p className="xmas-eyebrow">Final Chapter • Christmas Wish</p>
      <h1 className="xmas-title">Pick Your Christmas Wish, Baba 🌟</h1>
      <p className="xmas-subtext">
        Choose what we should do together next — or write your own wish for me!
      </p>

      <div className="xmas-wish-grid">
        {WISH_PRESETS.map((w) => {
          const isSelected = selectedPreset === w.label;
          return (
            <button
              key={w.label}
              type="button"
              className={`xmas-wish-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => handlePresetClick(w.label)}
              aria-pressed={isSelected}
            >
              <span className="xmas-wish-emoji">{w.emoji}</span>
              <span className="xmas-wish-label">{w.label}</span>
            </button>
          );
        })}
      </div>

      <div className="xmas-custom-wish">
        <label htmlFor="xmas-wish-input">Or type your own Christmas wish:</label>
        <input
          id="xmas-wish-input"
          type="text"
          placeholder="e.g. Surprise me, sunset drive, anything..."
          value={customWish}
          onChange={handleCustomChange}
        />
      </div>

      <div className="xmas-step-actions">
        <button type="button" className="xmas-btn-back" onClick={onBack}>
          ← Back
        </button>
        <button
          type="submit"
          className="xmas-btn-primary"
          disabled={!activeWish}
        >
          Send My Wish 🎄❤️
        </button>
      </div>
    </form>
  );
}

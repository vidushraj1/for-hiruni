export default function Step5ChristmasLetter({ onNext, onBack }) {
  return (
    <div className="xmas-card xmas-letter-wrapper">
      <p className="xmas-cross-glow" aria-hidden="true">✝</p>
      <p className="xmas-eyebrow">Chapter 4 • Our First Christmas Blessing</p>
      <h1 className="xmas-title">For My Hiruni ❤️</h1>

      <div className="xmas-verse-banner">
        <p className="xmas-verse-quote">
          &ldquo;Every good and perfect gift is from above, coming down from the Father of the
          heavenly lights.&rdquo;
        </p>
        <span className="xmas-verse-ref">James 1 : 17</span>
      </div>

      <div className="xmas-letter-scroll">
        <p className="xmas-letter-salutation">My dearest Baba,</p>
        <p>
          Looking back at this year, it still amazes me how God wrote our story. It started with a
          simple message about the front tent at church, turned into Singlish lessons, endless
          laughs, 9-hour phone calls, and somehow led us right here — celebrating our very first
          Christmas together.
        </p>
        <p>
          Thank you for the way you love me, Hiruni. For every{' '}
          <span className="xmas-highlight">&ldquo;breakfast gaththda?&rdquo;</span>, every{' '}
          <span className="xmas-highlight">&ldquo;beheth biwwda?&rdquo;</span>, every time you
          prayed for me when I was stressed or sick, and every time you gently reminded me to keep
          Jesus first. You care with a heart that is genuinely rare in this world.
        </p>
        <p>
          We&rsquo;ve had our ups and downs this year, and I know we&rsquo;re still growing — but
          one thing has never been clearer to me: you are the best gift God placed in my 2026. As we
          step into 2027, my promise to you is simple — to protect your heart, love you with
          patience and honesty, and walk hand-in-hand with you and Christ at the center of
          everything we build.
        </p>
        <p>
          Merry First Christmas, mage pana, mage Thangakutty, my Ellie. Here&rsquo;s to every
          Christmas still ahead of us. 🎄💗
        </p>
        <p className="xmas-letter-sign">— Always yours, Vidush (Your Manny) 🤍</p>
      </div>

      <div className="xmas-step-actions">
        <button type="button" className="xmas-btn-back" onClick={onBack}>
          ← Back
        </button>
        <button type="button" className="xmas-btn-primary" onClick={onNext}>
          Make a Christmas Wish 🌟 ➔
        </button>
      </div>
    </div>
  );
}

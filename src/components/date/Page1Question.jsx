import { useState, useRef } from 'react';
import catQuestion from '../../assets/cat-question.gif';

const NO_PHRASES = [
  "Aney please baba, thawa parak hithanna... 🥺",
  "Epaaa, 'No' kiyanna epa baba... 🥺",
  "Mage raththaran baba neda, 'Yes' click karanna ko... 🥺",
  "Aiyooo aye parak hithala balanna... 🥺",
  "Baha baha, 'No' obanna denne naaa... 🥺",
  "Aney duka hithenawa baba, epa... 🥺",
  "Mata adarei nam 'No' click karanna epa... 🥺",
  "Pissuda baba? Aye parak hithanna... 🥺",
  "Aney mage sudu baba neda... pleaseee... 🥺",
  "Eththatama epada? Aye poddak hithamu... 🥺",
  "Aney epa baba, 'Yes' thama oneee... 🥺",
  "Mata duka hithei baba, aye hithanna... 🥺",
];

export default function Page1Question({ onYes, track }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noText, setNoText] = useState('No...');
  const groupRef = useRef(null);
  const attemptRef = useRef(0);
  const lastPhraseRef = useRef('');

  const dodgeButton = () => {
    attemptRef.current += 1;
    const container = groupRef.current;
    const maxX = container ? Math.max(24, Math.min(72, container.clientWidth / 4)) : 48;

    const nx = (Math.random() - 0.5) * 2 * maxX;
    // Dodge sideways/downward so it never overlaps the Yes button above
    const ny = 6 + Math.random() * 34;

    let nextPhrase = NO_PHRASES[Math.floor(Math.random() * NO_PHRASES.length)];
    if (nextPhrase === lastPhraseRef.current && NO_PHRASES.length > 1) {
      nextPhrase = NO_PHRASES[(NO_PHRASES.indexOf(nextPhrase) + 1) % NO_PHRASES.length];
    }
    lastPhraseRef.current = nextPhrase;

    setNoPos({ x: nx, y: ny });
    setNoText(nextPhrase);
    return { attempt: attemptRef.current, phrase: nextPhrase };
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse') {
      dodgeButton();
    }
  };

  const handleNoClick = () => {
    const { attempt, phrase } = dodgeButton();
    track?.(`Tried to click No 😤 (attempt ${attempt})`, phrase, 'Date — Page 1');
  };

  return (
    <div className="date-card">
      <img src={catQuestion} alt="Cute cat holding a rose" className="date-gif" />
      <h1 className="date-title">Will you go on a date with me BABA? ❤️❤️❤️</h1>

      <div className="date-btn-group" ref={groupRef}>
        <button type="button" className="date-btn-yes" onClick={onYes}>
          Yes, I will 💗
        </button>
        <button
          type="button"
          className="date-btn-no"
          onClick={handleNoClick}
          onPointerEnter={handlePointerEnter}
          style={{
            transform: `translate(${noPos.x}px, ${noPos.y}px)`,
          }}
        >
          {noText}
        </button>
      </div>
    </div>
  );
}
import { useState, useEffect, useRef, useCallback } from 'react';
import { useTelegramTracker, escapeHtml } from './hooks/useTelegramTracker';
import { BG_MUSIC_SRC } from './data/christmasMemories';
import PageDots from './components/PageDots';
import SnowfallCanvas from './components/christmas/SnowfallCanvas';
import Step1GiftUnwrap from './components/christmas/Step1GiftUnwrap';
import Step2Timeline from './components/christmas/Step2Timeline';
import Step3MemoryTree from './components/christmas/Step3MemoryTree';
import Step4MiniGame from './components/christmas/Step4MiniGame';
import Step5ChristmasLetter from './components/christmas/Step5ChristmasLetter';
import Step6WishFinale from './components/christmas/Step6WishFinale';
import './styles/christmas.css';

const TOTAL_STEPS = 6;

export default function ChristmasApp() {
  const [step, setStep] = useState(1);
  const [quizResult, setQuizResult] = useState({ score: 0, total: 0 });
  const [savedWish, setSavedWish] = useState('');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef(null);
  const musicAutoStartedRef = useRef(false);
  const { sendRawMessage, track } = useTelegramTracker();

  useEffect(() => {
    document.title = 'Our First Christmas 🎄💗';
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const startMusicOnFirstTap = useCallback(() => {
    if (!BG_MUSIC_SRC || musicAutoStartedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;
    musicAutoStartedRef.current = true;
    audio.volume = 0.7;
    audio
      .play()
      .then(() => setMusicPlaying(true))
      .catch(() => {
        musicAutoStartedRef.current = false;
      });
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      musicAutoStartedRef.current = true;
      audio.play().then(() => setMusicPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  };

  const handleGiftNext = () => {
    sendRawMessage(`🎄 <b>Hiruni unwrapped her First Christmas gift!</b> 🎁💗`);
    setStep(2);
  };

  const handleTimelineNext = () => {
    track('Finished 2026 Timeline', 'Moving to the 7-Memory Christmas Tree', 'Christmas — Step 2');
    setStep(3);
  };

  const handleOpenMemory = (memory) => {
    track(`Opened Ornament #${memory.id} 🎄`, memory.title, 'Christmas — Step 3');
  };

  const handleQuizComplete = (score, total) => {
    setQuizResult({ score, total });
    sendRawMessage(
      `✨ <b>Christmas Quiz Completed!</b>

` +
      `<b>Score:</b> ${score} / ${total}`
    );
    setStep(5);
  };

  const handleSubmitWish = (wish) => {
    const cleanWish = wish.trim();
    setSavedWish(cleanWish);
    sendRawMessage(
      `🌟 <b>HIRUNI'S FIRST CHRISTMAS WISH!</b> 🎄💗

` +
      `<b>Wish:</b> ${escapeHtml(cleanWish)}
` +
      `<b>Quiz Score:</b> ${quizResult.score} / ${quizResult.total}`
    );
  };

  return (
    <div className="xmas-app-shell">
      <SnowfallCanvas />

      {/* Festive Fairy Lights Strip */}
      <div className="xmas-fairy-lights" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className={`xmas-bulb bulb-${i % 4}`} />
        ))}
      </div>

      <PageDots total={TOTAL_STEPS} current={step} />

      {/* Optional Background Music Toggle (auto-starts on first gift tap once BG_MUSIC_SRC is set) */}
      {BG_MUSIC_SRC && (
        <>
          <audio ref={audioRef} src={BG_MUSIC_SRC} loop preload="auto" />
          <button
            type="button"
            className="xmas-music-toggle"
            onClick={toggleMusic}
            aria-label={musicPlaying ? 'Pause Christmas music' : 'Play Christmas music'}
          >
            {musicPlaying ? '🎵 Playing' : '🔇 Music'}
          </button>
        </>
      )}

      <div className="xmas-content-wrapper">
        {step === 1 && (
          <Step1GiftUnwrap
            onNext={handleGiftNext}
            onFirstTap={startMusicOnFirstTap}
          />
        )}
        {step === 2 && (
          <Step2Timeline
            onNext={handleTimelineNext}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <Step3MemoryTree
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
            onOpenMemory={handleOpenMemory}
          />
        )}
        {step === 4 && (
          <Step4MiniGame
            onComplete={handleQuizComplete}
            onBack={() => setStep(3)}
          />
        )}
        {step === 5 && (
          <Step5ChristmasLetter
            onNext={() => setStep(6)}
            onBack={() => setStep(4)}
          />
        )}
        {step === 6 && (
          <Step6WishFinale
            quizScore={quizResult.score}
            quizTotal={quizResult.total}
            savedWish={savedWish}
            onSubmitWish={handleSubmitWish}
            onBack={() => setStep(5)}
            onRevisitTree={() => setStep(3)}
          />
        )}
      </div>
    </div>
  );
}

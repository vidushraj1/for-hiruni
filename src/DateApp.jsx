import { useState, useEffect } from 'react';
import { useTelegramTracker, escapeHtml } from './hooks/useTelegramTracker';
import PetalCanvas from './components/PetalCanvas';
import PageDots from './components/PageDots';
import Page1Question from './components/date/Page1Question';
import Page2Success from './components/date/Page2Success';
import Page3DateTime from './components/date/Page3DateTime';
import Page4Food from './components/date/Page4Food';
import Page5Final from './components/date/Page5Final';
import './styles/date.css';

const TOTAL_STEPS = 5;

export default function DateApp() {
  const [step, setStep] = useState(1);
  const [dateData, setDateData] = useState({ date: '', time: '', food: '' });
  const { sendRawMessage, track } = useTelegramTracker();

  useEffect(() => {
    document.title = 'Date With Hiruni? 💗';
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const handleYes = () => {
    sendRawMessage(`🌸 <b>She said YES to the date!</b> 🌸\n\nMoving to confirmation...`);
    setStep(2);
  };

  const handlePage2Next = () => {
    track('Clicked "lets GO"', '', 'Date — Page 2');
    setStep(3);
  };

  const handleTimeSubmit = () => {
    sendRawMessage(
      `📅 <b>Date &amp; Time Selected!</b>\n\n` +
      `<b>Date:</b> ${escapeHtml(dateData.date)}\n` +
      `<b>Time:</b> ${escapeHtml(dateData.time)}`
    );
    setStep(4);
  };

  const handleFoodSelect = (selectedFood) => {
    const cleanFood = selectedFood.trim();
    setDateData((prev) => ({ ...prev, food: cleanFood }));
    sendRawMessage(
      `🚨 <b>FINAL DATE CONFIRMED!</b> 🚨\n\n` +
      `📅 <b>Date:</b> ${escapeHtml(dateData.date)}\n` +
      `⏰ <b>Time:</b> ${escapeHtml(dateData.time)}\n` +
      `🍝 <b>Food:</b> ${escapeHtml(cleanFood)}`
    );
    setStep(5);
  };

  return (
    <div className="date-app-shell">
      <PetalCanvas />
      <PageDots total={TOTAL_STEPS} current={step} />

      <div className="date-content-wrapper">
        {step === 1 && <Page1Question onYes={handleYes} track={track} />}
        {step === 2 && <Page2Success onNext={handlePage2Next} />}
        {step === 3 && (
          <Page3DateTime
            dateData={dateData}
            setDateData={setDateData}
            onNext={handleTimeSubmit}
            onBack={() => setStep(2)}
          />
        )}
        {step === 4 && (
          <Page4Food
            initialFood={dateData.food}
            onSelect={handleFoodSelect}
            onBack={() => setStep(3)}
          />
        )}
        {step === 5 && <Page5Final dateData={dateData} />}
      </div>
    </div>
  );
}
import { useState } from 'react';

const FOODS = [
  { name: 'Sushi', emoji: '🍣' },
  { name: 'Burgers', emoji: '🍔' },
  { name: 'Pasta', emoji: '🍝' },
  { name: 'Tacos', emoji: '🌮' },
  { name: 'Ramen', emoji: '🍜' },
  { name: 'Dessert', emoji: '🍦' },
];

export default function Page4Food({ initialFood = '', onSelect, onBack }) {
  const isPreset = FOODS.some((f) => f.name === initialFood);
  const [selectedPreset, setSelectedPreset] = useState(isPreset ? initialFood : '');
  const [customFood, setCustomFood] = useState(!isPreset ? initialFood : '');

  const activeChoice = customFood.trim() || selectedPreset;

  const handlePresetClick = (name) => {
    setSelectedPreset(name);
    setCustomFood('');
  };

  const handleCustomChange = (e) => {
    const value = e.target.value;
    setCustomFood(value);
    if (value.trim()) {
      setSelectedPreset('');
    }
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (activeChoice) {
      onSelect(activeChoice);
    }
  };

  return (
    <form className="date-card" onSubmit={handleConfirm}>
      <h1 className="date-title">What are we feeling mage SUDU ❤️❤️❤️? 🍝✨</h1>

      <div className="date-food-grid">
        {FOODS.map((f) => {
          const isSelected = selectedPreset === f.name;
          return (
            <button
              type="button"
              key={f.name}
              className={`date-food-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => handlePresetClick(f.name)}
              aria-pressed={isSelected}
            >
              <span className="date-food-emoji">{f.emoji}</span>
              <span className="date-food-name">{f.name}</span>
            </button>
          );
        })}
      </div>

      <div className="custom-food-container">
        <label htmlFor="custom-food">Or type your own craving:</label>
        <input
          id="custom-food"
          type="text"
          placeholder="e.g. Kottu, Pizza..."
          value={customFood}
          onChange={handleCustomChange}
        />
      </div>

      <div className="date-step-actions">
        <button type="button" className="date-btn-back" onClick={onBack}>
          ← Back
        </button>
        <button
          type="submit"
          className="date-btn-yes"
          disabled={!activeChoice}
        >
          Set karanda ❤️
        </button>
      </div>
    </form>
  );
}
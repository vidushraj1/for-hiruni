const getLocalToday = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export default function Page3DateTime({ dateData, setDateData, onNext, onBack }) {
  const today = getLocalToday();
  const isFormValid = Boolean(
    dateData.date && dateData.date >= today && dateData.time
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      onNext();
    }
  };

  return (
    <form className="date-card form-card" onSubmit={handleSubmit}>
      <div className="date-icon">🗓️🐾</div>
      <h1 className="date-title">So... when are you free mage PANA ❤️❤️❤️?</h1>

      <div className="date-input-group">
        <label htmlFor="date-day">Pick a Day RATHARAN ❤️❤️❤️</label>
        <input
          id="date-day"
          type="date"
          min={today}
          required
          value={dateData.date}
          onChange={(e) => setDateData({ ...dateData, date: e.target.value })}
        />
      </div>

      <div className="date-input-group">
        <label htmlFor="date-time">What Time mage WIFEY ❤️❤️❤️? ⏰</label>
        <select
          id="date-time"
          required
          value={dateData.time}
          onChange={(e) => setDateData({ ...dateData, time: e.target.value })}
        >
          <option value="" disabled>
            Select a time...
          </option>
          <option value="5:00 PM">5:00 PM — This is the right answer</option>
          <option value="6:00 PM">6:00 PM — Meh parakku wadi meka</option>
          <option value="7:00 PM">7:00 PM — Nandamma mata banni</option>
          <option value="8:00 PM">8:00 PM — Hari mama iwarai mage gedara</option>
        </select>
      </div>

      <div className="date-step-actions">
        <button type="button" className="date-btn-back" onClick={onBack}>
          ← Back
        </button>
        <button type="submit" className="date-btn-yes" disabled={!isFormValid}>
          Ikmanta, set the date! ❤️
        </button>
      </div>
    </form>
  );
}
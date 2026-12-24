import smirkCat from '../../assets/smirk-cat.gif';

const formatDate = (isoDate) => {
  if (!isoDate) return 'Soon';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

export default function Page5Final({ dateData }) {
  return (
    <div className="date-card">
      <img
        src={smirkCat}
        alt="Manny and Ellie saying But it makes me happy."
        className="date-gif-wide"
      />
      <h1 className="date-title" style={{ marginTop: '8px' }}>
        glad you didn&rsquo;t say no. be ready BABA ❤️❤️❤️, I&rsquo;m coming to get you 🚗
      </h1>

      <div className="date-ticket">
        <div className="date-ticket-row">
          <span>Date</span>
          <strong>{formatDate(dateData?.date)}</strong>
        </div>
        <div className="date-ticket-row">
          <span>Time</span>
          <strong>{dateData?.time || 'TBA'}</strong>
        </div>
        <div className="date-ticket-row">
          <span>Craving</span>
          <strong>{dateData?.food || 'Surprise'}</strong>
        </div>
      </div>

      <p className="date-ps-text">
        P.S. normal people text. I made a website because im your Husband ❤️. big deal neh.
      </p>
      <p className="date-tease-text">
        P.P.S. I hope you like this one... because I&rsquo;m already thinking about what the next website will be for. 😉✨
      </p>
    </div>
  );
}
import ApologyApp from './ApologyApp';
import DateApp from './DateApp';
import ChristmasApp from './ChristmasApp';

export default function App() {
  const urlParams = new URLSearchParams(window.location.search);
  const app = urlParams.get('app');

  if (app === 'date') return <DateApp />;
  if (app === 'christmas') return <ChristmasApp />;
  return <ApologyApp />;
}

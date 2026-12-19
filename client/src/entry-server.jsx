// Builds page HTML ahead of time so search engines and AI tools can read it without running JavaScript.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Drills from './Drills.jsx';
import Home from './Home.jsx';
import { SiteProvider } from './site.jsx';

export function render(url, site) {
  const Page = url.startsWith('/drills') ? Drills : Home;
  return renderToString(
    <StaticRouter location={url}>
      <SiteProvider initial={site}><Page /></SiteProvider>
    </StaticRouter>,
  );
}

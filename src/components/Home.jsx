import { work, headshot, pdf } from '../data/work.js';
import { Icon, Card, External } from './Shared.jsx';

function Contours() {
  return (
    <svg
      className="contours"
      viewBox="0 0 930 560"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="line" x1="0" x2="1">
          <stop stopColor="#7ca4dc" stopOpacity="0" />
          <stop offset=".32" stopColor="#7796c2" stopOpacity=".42" />
          <stop offset=".78" stopColor="#cbab6c" stopOpacity=".66" />
          <stop offset="1" stopColor="#ecc370" stopOpacity=".82" />
        </linearGradient>
      </defs>
      <g stroke="url(#line)" strokeWidth=".9">
        {Array.from({ length: 31 }, (_, i) => (
          <path
            key={i}
            d={
              'M-20 ' +
              (485 + i * 6) +
              ' C 260 ' +
              (560 - i * 9) +
              ', 180 ' +
              (105 + i * 11) +
              ', 430 ' +
              (156 + i * 10) +
              ' S 760 ' +
              (428 - i * 10) +
              ', 980 ' +
              (52 - i * 7)
            }
          />
        ))}
      </g>
    </svg>
  );
}

export function Stats() {
  return (
    <div className="stats">
      <dl className="wrap">
        {[
          ['layers', '~50', 'AEM updates per week', 'Vanguard'],
          ['users', '1M+', 'Users supported', 'Vanguard'],
          ['box', '500+', 'Products added', 'room service 360°'],
        ].map(([icon, n, metric, company]) => (
          <div className="stat" key={n}>
            <dt aria-label={metric + ' at ' + company}>
              <span className="statIcon">
                <Icon name={icon} size={26} />
              </span>
              <span className="explain">
                {metric}
                <small>{company}</small>
              </span>
            </dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <Contours />
        <div className="wrap heroInner">
          <div className="heroText">
            <div className="eyebrow">Hi, I’m Kenny Cummings</div>
            <h1>
              AEM Web Content Author <br />
              <span>&amp;</span> Front-End Developer
            </h1>
            <p>
              I’ve published financial education at Vanguard, led a move from Shopify to Magento and
              built a strength-training app with React Native.
            </p>
            <div className="actions">
              <a className="button gold" href="#selected">
                View my work <Icon name="down" />
              </a>
              <External className="button outline" href={pdf}>
                View résumé
              </External>
            </div>
          </div>
          <div className="portrait">
            <img src={headshot} alt="Kenny Cummings" width="400" height="400" />
          </div>
        </div>
      </section>
      <Stats />
      <section className="wrap section" id="selected">
        <div className="sectionHead">
          <h2>Selected work</h2>
          <a className="link" href="/projects">
            View all work <Icon />
          </a>
        </div>
        <div className="cards">
          {work.slice(0, 3).map((item, i) => (
            <Card item={item} key={item.slug} number={i} />
          ))}
        </div>
      </section>
    </>
  );
}

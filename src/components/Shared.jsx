import { useState } from 'react';
import { img, pdf, word, email, linkedIn, github, walkthrough } from '../data/work.js';

const lines = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  external: 'M5 19 19 5M6 5h13v13',
  down: 'M12 3v17m-7-7 7 7 7-7',
  back: 'M20 12H4m7-7-7 7 7 7',
  file: 'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  mail: 'M3 5h18v14H3ZM3 6l9 7 9-7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  play: 'M7 4v16l13-8Z',
  pause: 'M8 5v14m8-14v14',
  layers: 'm2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  users:
    'M4 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2M10 3a3.5 3.5 0 1 0 .01 7A3.5 3.5 0 0 0 10 3Zm7 0a3.5 3.5 0 0 1 0 7m1 3a5 5 0 0 1 3 5v2',
  box: 'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
};
export function Icon({ name = 'arrow', size = 19 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={lines[name]} />
    </svg>
  );
}
export function External({ href, children, className = '', icon = 'external', download = false }) {
  return (
    <a
      className={'link ' + className}
      href={href}
      target={download ? undefined : '_blank'}
      rel="noopener noreferrer"
      download={download || undefined}
    >
      {children}
      <Icon name={icon} size={17} />
    </a>
  );
}
function Brand() {
  return (
    <a className="brand" href="/" aria-label="Kenny Cummings home">
      <img width="46" height="39" src="/kc.svg" alt="" />
      Kenny Cummings
    </a>
  );
}
export function Header({ page }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="header"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          document.getElementById('toggle').focus();
        }
      }}
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="wrap bar">
        <Brand />
        <button
          type="button"
          className="menubtn"
          id="toggle"
          aria-controls="menu"
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          <Icon size={25} name={open ? 'close' : 'menu'} />
        </button>
        <nav id="menu" data-open={open} aria-label="Main">
          <a
            href="/projects"
            aria-current={!['', 'about', 'contact', '404'].includes(page) ? 'page' : undefined}
          >
            Work
          </a>
          <a href="/about" aria-current={page === 'about' ? 'page' : undefined}>
            About
          </a>
          <External href={pdf}>Résumé</External>
          <a
            className="button navy"
            href="/contact"
            aria-current={page === 'contact' ? 'page' : undefined}
          >
            Contact <Icon name="arrow" size={17} />
          </a>
        </nav>
      </div>
    </header>
  );
}
export function Footer({ page }) {
  return (
    <footer>
      {page !== 'contact' && (
        <div className="wrap invite">
          <div>
            <div className="eyebrow">Get in touch</div>
            <h2>Let’s talk about your next project.</h2>
          </div>
          <a className="button gold" href="/contact">
            Contact me <Icon />
          </a>
        </div>
      )}
      <div className="wrap foot">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Kenny Cummings</span>
        <nav aria-label="Footer">
          <a href={'mailto:' + email}>Email</a>
          <External href={linkedIn}>LinkedIn</External>
          <External href={github}>GitHub</External>
          <External href={pdf}>Résumé (PDF)</External>
          <External href={word} download icon="download">
            Word
          </External>
        </nav>
      </div>
    </footer>
  );
}
export function Cover({ item, priority }) {
  const loading = priority ? 'eager' : 'lazy';
  return (
    <div className={'cover ' + item.slug}>
      {item.slug === 'archwake' ? (
        <div className="phones">
          {[2, 0, 1].map((i) => (
            <img
              key={i}
              loading={loading}
              src={img + 'archwake/' + walkthrough[i][0] + '.webp'}
              alt={walkthrough[i][1]}
            />
          ))}
        </div>
      ) : (
        <img loading={loading} alt={item.alt} src={img + item.image} />
      )}
    </div>
  );
}
export function Card({ item, number = 0 }) {
  return (
    <article className="card">
      <a href={'/' + item.slug} aria-label={'View ' + item.name + ' case study'}>
        <Cover item={item} priority={number < 3} />
        <div className="cardbody">
          <div className="label">{item.category}</div>
          <div className="row">
            <h3>{item.name}</h3>
            <span className="go">
              <Icon name="external" size={20} />
            </span>
          </div>
          <p>{item.summary}</p>
          <span className="link">
            View case study <Icon size={17} />
          </span>
        </div>
      </a>
    </article>
  );
}
export function PageIntro({ label, heading, children }) {
  return (
    <div className="pageIntro">
      <div className="wrap">
        <div className="eyebrow">{label}</div>
        <h1>{heading}</h1>
        {children}
      </div>
    </div>
  );
}

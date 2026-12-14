import { useEffect, useState } from 'react';
import { work, headshot, linkedIn, email, pdf, word, github } from '../data/work.js';
import { Card, External, Icon, PageIntro } from './Shared.jsx';

const groups = { 'All work': 'all', 'Web & content': 'Web', 'Apps & games': 'Products' };
export function Projects() {
  const [active, setActive] = useState('all');
  useEffect(() => {
    const restore = () => setActive(history.state?.category || 'all');
    restore();
    window.addEventListener('pageshow', restore);
    return () => window.removeEventListener('pageshow', restore);
  }, []);
  function select(value) {
    history.replaceState({ ...history.state, category: value }, '');
    setActive(value);
  }
  return (
    <>
      <PageIntro label="Portfolio" heading="My work">
        <p>From financial education and online stores to a training app and a role-playing game.</p>
      </PageIntro>
      <section className="wrap section" id="featured-professional-work">
        <h2 className="sr">Case studies</h2>
        <div className="filters" role="group" aria-label="Filter case studies">
          {Object.entries(groups).map(([label, value]) => (
            <button key={label} aria-pressed={active === value} onClick={() => select(value)}>
              {label}
            </button>
          ))}
        </div>
        <div className="cards" aria-live="polite">
          {work
            .filter((item) => active === 'all' || active === item.type)
            .map((item, i) => (
              <Card key={item.slug} number={i} item={item} />
            ))}
        </div>
        <div className="subsection" id="featured-technical-project">
          <h2>Product websites</h2>
          <div className="pair">
            <div>
              <External href="https://archwake.com/">Archwake</External>
              <p>
                I built a responsive product site with a workout walkthrough, an interactive avatar
                picker and a plan comparison for mobile visitors.
              </p>
            </div>
            <div>
              <External href="https://playterralus.com/">Terralus</External>
              <p>
                I built a React site with a character gallery, keyboard navigation, reduced-motion styles
                and a trailer that loads when you press play.
              </p>
            </div>
          </div>
        </div>
        <div className="subsection earlier" id="additional-web-development-projects">
          <h2>Earlier work</h2>
          <div>
            <External href="https://mykhailozakh.github.io/Your-Nutrition-Radar/#">
              Your Nutrition Radar
            </External>
            <p>A team project using JavaScript and a recipe API.</p>
          </div>
          <div>
            <External href="https://github.com/kennycummings/javascript-quiz-game">
              JavaScript Quiz Game
            </External>
            <p>A timed quiz with client-side score tracking. View the source on GitHub.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <div className="wrap section">
      <div className="bio">
        <img src={headshot} width="400" height="400" alt="Kenny Cummings" />
        <div>
          <div className="eyebrow">About me</div>
          <h1>I’m Kenny Cummings.</h1>
          <p>
            I’m a web content author and front-end developer based in Warrington, Pennsylvania. I started
            in e-commerce, where I learned how much a product’s name, photo or filter can change the way
            someone shops.
          </p>
          <p>
            At Vanguard I applied that attention to financial education. I worked with designers and
            engineers to turn approved content into accessible, responsive pages in Adobe Experience
            Manager.
          </p>
          <p>
            Outside of enterprise work, I build <a href="/archwake">Archwake</a> and{' '}
            <a href="/terralus">Terralus</a>. They bring two of my interests into my development work —
            strength training and writing music for games.
          </p>
          <div className="actions">
            <External className="button navy" href={pdf}>
              View résumé
            </External>
            <External href={github}>GitHub</External>
          </div>
        </div>
      </div>
      <div className="subsection">
        <h2>Experience</h2>
        {work
          .filter((item) => item.type === 'Web')
          .map((item) => (
            <a key={item.slug} className="job" href={'/' + item.slug}>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
              <time>{item.dates}</time>
              <Icon />
            </a>
          ))}
      </div>
      <div className="subsection">
        <h2>Education</h2>
        <div className="pair">
          <div>
            <h3>University of Pennsylvania</h3>
            <p>Full Stack Web Developer Bootcamp Certificate, 2024</p>
          </div>
          <div>
            <h3>Loyola University Maryland</h3>
            <p>BBA in General Business, cum laude, 2014</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export function Contact() {
  return (
    <div className="wrap section contact">
      <div>
        <div className="eyebrow">Contact</div>
        <h1>Let’s talk.</h1>
        <p>
          I’m open to AEM authoring, content engineering and front-end development roles. Email me about
          the team, the work and what you’re looking for.
        </p>
        <span className="location">
          <Icon name="pin" /> Warrington, Pennsylvania
        </span>
      </div>
      <div className="contactList">
        <a href={'mailto:' + email}>
          <span>Email</span>
          {email}
          <Icon name="mail" />
        </a>
        <a href="tel:+12154320306">
          <span>Phone</span>(215) 432-0306
          <Icon name="external" />
        </a>
        <External href={linkedIn}>
          <span>LinkedIn</span>Kenny Cummings
        </External>
        <div className="actions">
          <External className="button navy" href={pdf}>
            View résumé (PDF)
          </External>
          <External href={word} download icon="download">
            Download Word
          </External>
        </div>
      </div>
    </div>
  );
}

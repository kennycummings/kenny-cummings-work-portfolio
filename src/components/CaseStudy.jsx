import { useEffect, useState } from 'react';
import { img, scenes, walkthrough, work } from '../data/work.js';
import { Cover, External, Icon } from './Shared.jsx';

function Story({ title, children }) {
  return (
    <section className="story">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
function Vanguard() {
  return (
    <>
      <Story title="Publishing at scale">
        <p>
          I delivered about 50 page, component and content fragment updates each week against a 48-hour
          turnaround target. Designers, engineers and I tracked the requirements and approvals in
          Workfront and Jira.
        </p>
        <p>
          A page in AEM and a secure article delivered through a headless application needed different
          checks. For page-based work, I could review the layout in context. For shared fragments, I also
          had to consider how the destination would render the fields.
        </p>
      </Story>
      <Story title="From draft to release">
        <h3>Prepare the content</h3>
        <p>
          I assembled pages with reusable components, managed PDFs, images and video in Adobe DAM, and
          applied search metadata and semantic HTML.
        </p>
        <h3>Check the layout</h3>
        <p>
          I used HTML, CSS and JavaScript to correct layout issues across breakpoints. When behavior
          varied by browser, I reproduced and documented the issue so engineering and QA could check the
          same conditions.
        </p>
      </Story>
      <figure className="plate">
        <External href={work[0].url} className="sample">
          <img loading="lazy" src={img + work[0].image} alt={work[0].alt} />
        </External>
        <figcaption>
          Published example from Vanguard’s participant site. The reading time, introduction and
          illustration sit inside a reusable article layout. My role was web production and QA.
        </figcaption>
      </figure>
    </>
  );
}

function Awma() {
  const [later, show] = useState(false);
  return (
    <>
      <Story title="A clearer starting point">
        <p>
          During the move from Shopify to Magento, I redesigned the homepage, managed content apps and
          updated navigation. A shopper looking for a uniform needs to reach the right category. A
          wholesale buyer needs a direct route to registration.
        </p>
        <p>
          I used HTML, CSS, JavaScript and Shopify Liquid to maintain the storefront, then used Google
          Analytics and Google Ads to find product gaps and guide copy and SEO updates.
        </p>
      </Story>
      <section className="compare">
        <h2>How the navigation changed</h2>
        <div className="filters" role="group" aria-label="Storefront version">
          <button aria-pressed={!later} onClick={() => show(false)}>
            Earlier homepage
          </button>
          <button aria-pressed={later} onClick={() => show(true)}>
            Later homepage
          </button>
        </div>
        <figure className="plate">
          <a
            href={img + (later ? 'AWMA-homepage-new' : 'AWMA-homepage') + '.webp'}
            target="_blank"
            rel="noreferrer"
          >
            <img
              loading="lazy"
              src={img + (later ? 'AWMA-homepage-new' : 'AWMA-homepage') + '.webp'}
              alt={
                later
                  ? 'A wholesale signup link alongside the main shopping categories'
                  : 'AWMA navigation with the uniform categories expanded'
              }
            />
          </a>
          <figcaption aria-live="polite">
            {later
              ? 'Later capture, 2025. Wholesale signup appears at the start of the navigation, beside the merchandise categories. The store continued to evolve after my work in 2022–23.'
              : 'Earlier capture, 2023. The uniform menu exposes individual styles. Wholesale signup sits above the category links on the far right.'}
          </figcaption>
        </figure>
      </section>
    </>
  );
}

const products = [
  ['Leaf coffee table', 'Table', 'Wood'],
  ['Lounge chair', 'Chair', 'Fabric'],
  ['Dining chair', 'Chair', 'Wood'],
  ['Side table', 'Table', 'Glass'],
];
function Room() {
  const [choice, setChoice] = useState('All');
  const [sort, setSort] = useState(false);
  const rows = products.filter((row) => choice === 'All' || row[1] === choice);
  if (sort) rows.sort((a, b) => a[0].localeCompare(b[0]));
  return (
    <>
      <Story title="From a specification to a filter">
        <p>
          I matched product specifications, descriptions and images to each brand, edited product
          photography in Photoshop and configured how Magento displayed and sorted results. Consistent
          category values are what make a filter useful across hundreds of products.
        </p>
      </Story>
      <section className="demo">
        <div className="label">Interactive example · Sample data</div>
        <h2>Browse the catalog</h2>
        <p>I recreated this small example to show how a category filter and sort order work together.</p>
        <div className="row">
          <div className="filters" role="group" aria-label="Furniture type">
            {['All', 'Table', 'Chair'].map((t) => (
              <button key={t} aria-pressed={t === choice} onClick={() => setChoice(t)}>
                {t === 'All' ? t : t + 's'}
              </button>
            ))}
          </div>
          <label>
            Sort{' '}
            <select
              value={sort ? 'name' : 'default'}
              onChange={(e) => setSort(e.target.value === 'name')}
            >
              <option value="default">Featured</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>
        <ul aria-live="polite">
          {rows.map((row) => (
            <li className="row" key={row[0]}>
              <strong>{row[0]}</strong>
              <span>{row[2]}</span>
            </li>
          ))}
        </ul>
      </section>
      <Story title="Editorial work">
        <p>
          I also wrote WordPress articles connecting design trends to the catalog. This piece follows the
          shape of a leaf from a seasonal theme to specific coffee tables, with links for readers who
          want a closer look.
        </p>
      </Story>
      <figure className="plate">
        <img src={img + work[4].image} loading="lazy" alt={work[4].alt} />
        <figcaption>
          Archived article from room service 360°, “The Changing of the Seasons: Fall Is Here.”
        </figcaption>
      </figure>
    </>
  );
}

function Walkthrough() {
  const [index, change] = useState(0);
  const [playing, play] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (index === walkthrough.length - 1) play(false);
      else change(index + 1);
    }, 6000);
    return () => clearTimeout(timer);
  }, [playing, index]);
  const [shot, alt, explanation] = walkthrough[index];
  function selectStep(i) {
    change((i + walkthrough.length) % walkthrough.length);
    play(false);
  }
  return (
    <section className="tour" id="walkthrough" aria-label="Archwake walkthrough">
      <div className="screen">
        <button aria-label="Previous step" onClick={() => selectStep(index - 1)}>
          <Icon name="back" />
        </button>
        <a href={img + 'archwake/' + shot + '.webp'} target="_blank" rel="noreferrer">
          <img src={img + 'archwake/' + shot + '.webp'} alt={'Archwake app — ' + alt} />
        </a>
        <button aria-label="Next step" onClick={() => selectStep(index + 1)}>
          <Icon />
        </button>
      </div>
      <div>
        <div className="eyebrow">Interactive walkthrough</div>
        <h2>From workout to personal record</h2>
        <div className="stepCaption" aria-live="polite">
          <strong>
            {index + 1} of 3 · {alt}
          </strong>
          <p>{explanation}</p>
        </div>
        <div className="steps">
          {walkthrough.map(([id, title, body], i) => (
            <button key={id} onClick={() => selectStep(i)} aria-pressed={index === i}>
              <span>0{i + 1}</span>
              <span>
                {title}
                {i === index && <small>{body}</small>}
              </span>
            </button>
          ))}
        </div>
        <button
          className="link"
          onClick={() => {
            if (!playing && index === 2) change(0);
            play(!playing);
          }}
        >
          <Icon name={playing ? 'pause' : 'play'} size={17} />
          {playing ? 'Pause walkthrough' : 'Play walkthrough'}
        </button>
      </div>
    </section>
  );
}
function Archwake() {
  const [avatar, choose] = useState(0);
  const portraits = [
    ['azure-warrior', 'Azure Warrior'],
    ['gold-guardian', 'Gold Guardian'],
    ['steel-strider', 'Steel Rogue'],
  ];
  return (
    <>
      <Walkthrough />
      <Story title="Building PR Forge">
        <p>
          I built the program logic in TypeScript. It uses a training max and the lifter’s equipment to
          suggest sets, reps and weights. If a piece of equipment is missing, the app can suggest a
          substitute with a similar movement pattern.
        </p>
        <p>
          I store workouts and settings on the device with AsyncStorage. That lets someone start without
          an account and transfer a profile with a JSON export. A saved workout also updates the training
          history and character progression.
        </p>
      </Story>
      <section className="avatars">
        <img
          src={img + 'archwake/' + portraits[avatar][0] + '-20261009.png'}
          width="320"
          height="320"
          loading="lazy"
          alt={portraits[avatar][1] + ' portrait preview'}
        />
        <div>
          <div className="label">Avatar Forge · Art preview</div>
          <h2>Personalizing the character</h2>
          <p>
            Lifters choose a class, portrait, accent and aura. Training unlocks new options. Try a
            portrait from the product site below.
          </p>
          <div className="swatches">
            {portraits.map(([slug, name], i) => (
              <button key={slug} onClick={() => choose(i)} aria-label={name} aria-pressed={avatar === i}>
                <img src={img + 'archwake/' + slug + '-20261009.png'} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <strong aria-live="polite">{portraits[avatar][1]}</strong>
        </div>
      </section>
      <Story title="Subscriptions and testing">
        <p>
          I separated access to Plus features from the workout profile. RevenueCat checks the current
          purchase entitlement, so importing a workout backup cannot grant a subscription.
        </p>
        <p>
          I tested monthly, annual and lifetime access through Google Play’s internal track. Android
          testing is underway, and the iPhone beta is invite-only through TestFlight.
        </p>
        <External href="https://archwake.com/beta/">Check beta availability</External>
      </Story>
      <Story title="The product website">
        <p>
          I built the responsive Archwake site around the same three steps shown above. A portrait picker
          lets visitors explore Avatar Forge, and the pricing section compares the subscription and
          lifetime options on mobile.
        </p>
        <External href="https://archwake.com/#avatar-forge">Explore the avatar picker</External>
      </Story>
    </>
  );
}

const trailerBase = '/assets/video/terralus/20261212/Terralus-Gameplay-Trailer-45s';

function TerralusTrailer() {
  return (
    <figure className="video" id="trailer">
      <video
        controls
        playsInline
        preload="none"
        width="1920"
        height="1080"
        aria-label="Terralus gameplay trailer, 45 seconds"
        poster={trailerBase + '-cover.jpg'}
        src={trailerBase + '.mp4'}
      >
        <track kind="captions" src={trailerBase + '.en.vtt'} srcLang="en" label="English" />
      </video>
      <figcaption className="row">
        <strong>Gameplay trailer · 0:45</strong>
        <External href={trailerBase + '.mp4'}>Open video</External>
      </figcaption>
    </figure>
  );
}

function Terralus() {
  const [index, set] = useState(0);
  const current = scenes[index];
  const shift = (n) => set((i) => (i + n + scenes.length) % scenes.length);
  return (
    <>
      <Story title="Combat on a small screen">
        <p>
          In active-time combat, players need to see who can act, choose a command and identify its
          target. I built the command menu as a vertical stack with the party and enemies visible on
          either side. On mobile, a player can tap a command and then select a target.
        </p>
        <p>
          I used GDScript for targeting, equipment, inventory and character status. I also built the
          interactions for Resonance skills, where two characters combine their abilities.
        </p>
      </Story>
      <section
        id="screenshots"
        aria-label="Terralus gameplay gallery"
        className="gallery"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') shift(-1);
          if (e.key === 'ArrowRight') shift(1);
        }}
      >
        <figure>
          <a
            href={current.src}
            target="_blank"
            rel="noreferrer"
            title="Open the full-resolution screenshot in a new tab"
          >
            <img
              width="1920"
              height="1080"
              src={current.src}
              alt={current.alt}
              loading="lazy"
            />
          </a>
          <figcaption className="row">
            <button aria-label="Previous screenshot" onClick={() => shift(-1)}>
              <Icon name="back" />
            </button>
            <span aria-live="polite">
              {index + 1} / {scenes.length} · {current.title}
            </span>
            <button aria-label="Next screenshot" onClick={() => shift(1)}>
              <Icon />
            </button>
          </figcaption>
        </figure>
        <div className="thumbs">
          {scenes.map(({ id, title, thumbnail }, n) => (
            <button key={id} onClick={() => set(n)} aria-label={title} aria-pressed={n === index}>
              <img width="240" height="135" src={thumbnail} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </section>
      <Story title="Sound and story">
        <p>
          I composed the music and integrated it with dialogue, cutscenes and exploration. In the
          trailer, listen for the shift from a quiet campfire conversation to the crossing into Atlex
          and the party’s next battle.
        </p>
      </Story>
      <TerralusTrailer />
      <Story title="The game website">
        <p>
          I built the React site to let visitors explore the world, meet the party and register interest
          in playtesting. I added keyboard focus styles, reduced-motion support and a trailer that loads
          when visitors press play.
        </p>
        <External href="https://playterralus.com/">Explore the game site</External>
      </Story>
    </>
  );
}
const details = {
  vanguard: Vanguard,
  archwake: Archwake,
  awma: Awma,
  terralus: Terralus,
  roomservice360: Room,
};
export default function CaseStudy({ item }) {
  const Detail = details[item.slug],
    next = work[(work.indexOf(item) + 1) % work.length];
  return (
    <article className="case">
      <div className="wrap">
        <a className="link back" href="/projects">
          <Icon name="back" size={17} /> All work
        </a>
        <div className="caseIntro">
          <div>
            <div className="eyebrow">{item.category}</div>
            <h1>{item.name}</h1>
            <h2>{item.title}</h2>
            <p>{item.intro}</p>
            <div className="actions">
              {item.url && (
                <External className="button navy" href={item.url}>
                  {item.action}
                </External>
              )}
              {item.slug === 'archwake' && (
                <a className="link" href="#walkthrough">
                  Walkthrough <Icon name="down" size={17} />
                </a>
              )}
              {item.slug === 'terralus' && (
                <div className="terralus-media">
                  <a className="link" href="#trailer">
                    <Icon name="play" size={16} /> Trailer
                  </a>
                  <a className="link" href="#screenshots">
                    Screenshots <Icon name="down" size={17} />
                  </a>
                </div>
              )}
            </div>
          </div>
          <Cover item={item} priority />
        </div>
        <dl className="facts">
          <div>
            <dt>My role</dt>
            <dd>{item.role}</dd>
          </div>
          <div>
            <dt>{item.type === 'Web' ? 'Dates' : 'Status'}</dt>
            <dd>{item.dates}</dd>
          </div>
          <div>
            <dt>Tools & skills</dt>
            <dd>{item.skills.join(', ')}</dd>
          </div>
        </dl>
      </div>
      <div className="wrap detail">
        <Detail />
      </div>
      <div className="wrap next">
        <a className="row" href={'/' + next.slug}>
          <span>
            <span className="label">Next project</span>
            <strong>{next.name}</strong>
          </span>
          <Icon size={32} />
        </a>
      </div>
    </article>
  );
}

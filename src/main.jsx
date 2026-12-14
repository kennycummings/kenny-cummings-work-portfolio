import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { pages } from './data/work.js';
import './index.css';
import './cases.css';
import './responsive.css';

const key = location.pathname
  .replace(/\.html$/, '')
  .replace(/^\/|\/$/g, '')
  .replace(/^index$/, '');
const redirect = {
  indevelopment: 'terralus',
  'daily-fitness-quest': 'archwake',
  work: 'projects',
  resume: 'assets/Kenny-C-Cummings-Resume.pdf',
};
if (Object.hasOwn(redirect, key)) location.replace('/' + redirect[key]);
else {
  const page = Object.hasOwn(pages, key) ? key : '404';
  const el = document.getElementById('root');
  const app = <App page={page} />;
  if (el.firstElementChild && document.title === pages[page][0]) hydrateRoot(el, app);
  else if (el.firstElementChild && location.pathname.endsWith('/') && page && page !== '404')
    location.replace('/' + page + location.search + location.hash);
  else {
    document.title = pages[page][0];
    createRoot(el).render(app);
  }
}

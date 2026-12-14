import { readFileSync, writeFileSync } from 'node:fs';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import { pages, domain } from './data/work.js';
import App from './App.jsx';

const shell = readFileSync('build/index.html', 'utf8');
const routes = Object.keys(pages).filter((slug) => slug !== '404');
for (const [slug, [title, description]] of Object.entries(pages)) {
  const canonical = domain + '/' + slug;
  const image = domain + '/assets/share/' + (slug || 'home') + '.jpg';
  const meta = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {slug === '404' ? (
        <meta name="robots" content="noindex" />
      ) : (
        <link rel="canonical" href={canonical} />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Kenny Cummings" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>,
  );
  const html = shell
    .replace('<title>Kenny Cummings</title>', '')
    .replace('<!--portfolio-meta-->', () => meta)
    .replace('<!--portfolio-content-->', () => renderToString(<App page={slug} />));
  if (!html.includes('<h1>') || !html.includes('og:image'))
    throw Error('Missing static content for ' + slug);
  // Use flat HTML so extensionless URLs resolve to the same document in Vite and Netlify.
  writeFileSync('build/' + (slug || 'index') + '.html', html);
}
writeFileSync(
  'build/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes.map((slug) => '<url><loc>' + domain + '/' + slug + '</loc></url>').join('\n') +
    '</urlset>',
);
writeFileSync('build/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + domain + '/sitemap.xml\n');

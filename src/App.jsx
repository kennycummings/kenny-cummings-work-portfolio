import Home from './components/Home.jsx';
import { Projects, About, Contact } from './components/Pages.jsx';
import { Header, Footer, PageIntro } from './components/Shared.jsx';
import CaseStudy from './components/CaseStudy.jsx';
import { work } from './data/work.js';

function Missing() {
  return (
    <PageIntro label="404" heading="Page not found">
      <a className="button gold" href="/projects">
        See my work
      </a>
    </PageIntro>
  );
}
export default function App({ page }) {
  const project = work.find((item) => item.slug === page);
  const Page = { '': Home, projects: Projects, about: About, contact: Contact }[page] || Missing;
  return (
    <>
      <Header page={page} />
      <main tabIndex="-1" id="main">
        {project ? <CaseStudy item={project} /> : <Page />}
      </main>
      <Footer page={page} />
    </>
  );
}

import { education, experience, featured, links, moreProjects, profile, type Entry, type Project } from './data/content';

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <div className="wrap">
        <header>
          <span className="name">{profile.name}</span>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main>
          <div className="intro">
            <h1>Hi, I’m Kingsley. I’m a <span className="nowrap">full-stack</span> developer at SteezeNYC.</h1>
            <p>{profile.intro}</p>
            <div className="links">
              <a className="btn" href={links.resume}>Read my resume</a>
              <a href={links.github}>GitHub</a>
              <a href={links.linkedin}>LinkedIn</a>
              <a href={`mailto:${links.email}`}>Email</a>
            </div>
          </div>

          <section id="work">
            <h2>Selected work</h2>
            {featured.map((p) => <Feature key={p.title} {...p} />)}
            <ul className="more">
              {moreProjects.map((p) => (
                <li key={p.title}><a href={p.url}>{p.title}</a><span>{p.text}</span></li>
              ))}
            </ul>
          </section>

          <Entries id="experience" title="Experience" items={experience} />
          <Entries id="education" title="Education" items={education} />
        </main>
        <footer id="contact">
          <h2>Contact</h2>
          <div className="links">
            <a href={`mailto:${links.email}`}>{links.email}</a>
            <a href={links.cv} download="Kingsley-Ani-Resume.pdf">Download resume (PDF)</a>
          </div>
        </footer>
      </div>
    </>
  );
}

function Feature({ title, image, text, stack, live, source }: Project) {
  return (
    <article className="project">
      <img src={image} alt={`${title} screenshot`} width={800} height={800} />
      <div>
        <h3>{title}</h3>
        {text.map((t) => <p key={t}>{t}</p>)}
        <p className="stack">{stack}</p>
        <div className="links">
          <a href={live.url}>{live.label}</a>
          {source && <a href={source} aria-label={`${title} source code`}>Source code</a>}
        </div>
      </div>
    </article>
  );
}

function Entries({ id, title, items }: { id: string; title: string; items: Entry[] }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {items.map((e) => (
        <div className="entry" key={e.title}>
          <div className="when">{e.when}</div>
          <div><h3>{e.title}</h3><p>{e.text}</p></div>
        </div>
      ))}
    </section>
  );
}

import { profile, projects, skills, contact } from './content.js'

function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#top" className="logo">{profile.name}</a>
        <nav className="nav__links" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a href={profile.resumeUrl} className="btn btn--secondary btn--small">Résumé</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero container" id="top">
      {profile.available && (
        <p className="label status"><span className="status__dot" aria-hidden="true" />Available for new projects</p>
      )}
      <h1 className="display">{profile.headline}</h1>
      <p className="lead">{profile.intro}</p>
      <div className="actions">
        <a href="#work" className="btn btn--primary">View my work</a>
        <a href="#contact" className="btn btn--secondary">Get in touch</a>
      </div>
    </section>
  )
}

function SectionHeader({ label, title, aside }) {
  return (
    <div className="section-header">
      <div>
        <p className="label">{label}</p>
        <h2 className="heading">{title}</h2>
      </div>
      {aside}
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <a className="card" href={project.link} target="_blank" rel="noreferrer">
      <div className="card__thumb">
        {project.image ? <img src={project.image} alt="" /> : <span className="label">Project screenshot</span>}
      </div>
      <div className="card__title">
        <h3>{project.title}</h3>
        <span className="card__arrow" aria-hidden="true">↗</span>
      </div>
      <p className="muted">{project.description}</p>
      <p className="label">{project.tags.join(' · ')}</p>
    </a>
  )
}

function Work() {
  return (
    <section className="section bordered" id="work">
      <div className="container">
        <SectionHeader
          label="01 / Selected work"
          title="Projects"
          aside={<a className="muted link" href={contact.links[0].url} target="_blank" rel="noreferrer">View all on GitHub ↗</a>}
        />
        <div className="grid">
          {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section bordered surface" id="skills">
      <div className="container">
        <SectionHeader label="02 / Skills" title="What I work with" />
        <div className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <h3 className="title">{s.group}</h3>
              <ul className="pills">
                {s.items.map((i) => <li key={i} className="pill">{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact">
          <p className="label">03 / Contact</p>
          <h2 className="display">Let's build something together.</h2>
          <p className="lead">Have a project, a role, or just want to say hi? My inbox is always open.</p>
          <div className="actions">
            <a href={`mailto:${contact.email}`} className="btn btn--primary">{contact.email}</a>
          </div>
          <ul className="contact__links">
            {contact.links.map((l) => (
              <li key={l.label}><a className="label" href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Skills />
        <Contact />
      </main>
      <footer className="footer bordered">
        <div className="container footer__inner muted">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React</span>
        </div>
      </footer>
    </>
  )
}

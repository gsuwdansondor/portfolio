const { useState, useEffect, useMemo } = React;

const PROFILE = {
  name: "Suvdansondor",
  role: "First-year Computer Science student at Gachon University, learning to build things for the web.",
  school: "Gachon University · South Korea",
  email: "your-email@example.com",
  github: "https://github.com/gsuwdansondor",
  linkedin: "https://linkedin.com",
  formspreeUrl: "",
};

const SKILL_GROUPS = [
  {
    category: "Frontend & Web",
    items: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    category: "Languages & Backend",
    items: ["Node.js", "C++", "Python"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git"],
  },
];

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "light";
    } catch {
      return "light";
    }
  });

  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [tilt, setTilt] = useState(0);

  useEffect(() => {
    let prevX = window.innerWidth / 2;
    const handleMouseMove = (e) => {
      const deltaX = e.clientX - prevX;
      const newTilt = Math.max(-20, Math.min(20, deltaX * 1.2));
      prevX = e.clientX;

      setMousePos({ x: e.clientX, y: e.clientY });
      setTilt(newTilt);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    fetch("projects.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load projects.json");
        return res.json();
      })
      .then((data) => {
        setProjects(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setActiveProject(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const types = useMemo(() => {
    return ["All", ...new Set(projects.map((p) => p.type).filter(Boolean))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesType = filter === "All" || p.type === filter;
      const matchesSkill =
        !selectedSkill || (p.tags && p.tags.includes(selectedSkill));
      return matchesType && matchesSkill;
    });
  }, [projects, filter, selectedSkill]);

  function toggleSkill(skill) {
    setSelectedSkill((prev) => (prev === skill ? null : skill));
  }

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <>
      <header className="site-header">
        <a className="logo" href="#top">
          {PROFILE.name}
        </a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-bg-purple" aria-hidden="true"></div>
          <div className="hero-stars" aria-hidden="true"></div>
          <div className="hero-objects" aria-hidden="true">
            <img
              className="hero-earth"
              src="https://salehriaz.com/404Page/img/earth.svg"
              alt=""
            />
            <img
              className="hero-moon"
              src="https://salehriaz.com/404Page/img/moon.svg"
              alt=""
            />
          </div>

          <div className="hero-inner">
            <p className="eyebrow">{PROFILE.school}</p>
            <h1>Hi, I'm {PROFILE.name}.</h1>
            <p className="lead">{PROFILE.role}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                See my projects
              </a>
              <a className="btn btn-ghost" href="#contact">
                Get in touch
              </a>
            </div>
            <div className="social-row" aria-label="Links">
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${PROFILE.email}`}>Email</a>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <h2>About me</h2>
            <div className="bento-grid">
              <article className="bento-card bento-wide">
                <h3>Building &amp; Learning</h3>
                <p>
                  I study Computer Science at Gachon University in South Korea.
                  I'm at the start of my degree and I enjoy turning what I learn
                  in class into small projects I can actually use.
                </p>
                <p>
                  This site started as a web programming class project, and I'll
                  keep adding to it as I learn more.
                </p>
              </article>

              <article className="bento-card">
                <h3>Education</h3>
                <p className="bento-highlight">B.S. in Computer Science</p>
                <p className="muted">Gachon University · First Year</p>
              </article>

              <article className="bento-card">
                <h3>Current Focus</h3>
                <p>
                  Strengthening core HTML, CSS, JavaScript, and React
                  fundamentals while building clean, interactive interfaces.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-tint">
          <div className="container">
            <div className="section-head-row">
              <div>
                <h2>Skills</h2>
                <p className="muted">
                  Click a skill to highlight matching projects below.
                </p>
              </div>
              {selectedSkill && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setSelectedSkill(null)}
                >
                  Clear filter ({selectedSkill})
                </button>
              )}
            </div>

            <div className="skill-groups">
              {SKILL_GROUPS.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h3>{group.category}</h3>
                  <ul className="skill-list">
                    {group.items.map((skill) => {
                      const active = selectedSkill === skill;
                      return (
                        <li key={skill}>
                          <button
                            type="button"
                            className={"skill-pill" + (active ? " active" : "")}
                            aria-pressed={active}
                            onClick={() => toggleSkill(skill)}
                          >
                            {skill}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <h2>Projects</h2>

            {loading && <p className="muted">Loading projects…</p>}
            {error && (
              <p className="muted">
                Projects could not load. Please refresh the page or check{" "}
                <code>projects.json</code>.
              </p>
            )}

            {!loading && !error && (
              <>
                <div
                  className="filters"
                  role="group"
                  aria-label="Filter projects"
                >
                  {types.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={"chip" + (t === filter ? " active" : "")}
                      aria-pressed={t === filter}
                      onClick={() => setFilter(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                {filteredProjects.length === 0 ? (
                  <p className="muted">No projects match the current filter.</p>
                ) : (
                  <div className="project-grid">
                    {filteredProjects.map((p) => (
                      <article className="project" key={p.id}>
                        <div className="project-top">
                          <span className="project-type">{p.type}</span>
                          {p.featured && (
                            <span className="project-badge">Featured</span>
                          )}
                        </div>
                        <h3>{p.title}</h3>
                        <p>{p.description}</p>
                        <ul className="tags">
                          {(p.tags || []).map((tag) => (
                            <li
                              key={tag}
                              className={
                                selectedSkill === tag ? "highlighted" : ""
                              }
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                        <div className="project-actions">
                          <button
                            type="button"
                            className="btn-link"
                            onClick={() => setActiveProject(p)}
                          >
                            Details
                          </button>
                          {p.repo && (
                            <a href={p.repo} target="_blank" rel="noreferrer">
                              GitHub
                            </a>
                          )}
                          {p.demo && (
                            <a href={p.demo} target="_blank" rel="noreferrer">
                              Live Demo
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <section id="contact" className="section section-tint">
          <div className="container narrow">
            <h2>Contact</h2>
            <p>Send me a message and I will reply by email.</p>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 {PROFILE.name} · Gachon University</p>
      </footer>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="project-type">{activeProject.type}</span>
                <h3 id="modal-title">{activeProject.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setActiveProject(null)}
              >
                ×
              </button>
            </div>
            <p>{activeProject.description}</p>
            {Array.isArray(activeProject.highlights) &&
              activeProject.highlights.length > 0 && (
                <ul className="modal-highlights">
                  {activeProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            <ul className="tags">
              {(activeProject.tags || []).map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="project-actions modal-footer-actions">
              {activeProject.repo && (
                <a
                  className="btn btn-primary"
                  href={activeProject.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </a>
              )}
              {activeProject.demo && (
                <a
                  className="btn btn-ghost"
                  href={activeProject.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <div
        className="hero-astronaut-wrap"
        style={{
          transform: `translate3d(${mousePos.x + 15}px, ${mousePos.y + 15}px, 0) rotate(${tilt}deg)`,
        }}
      >
        <img
          src="https://salehriaz.com/404Page/img/astronaut.svg"
          alt="Floating Astronaut Cursor"
          style={{ width: "100%", height: "auto" }}
        />
      </div>
    </>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function send(e) {
    e.preventDefault();
    if (!PROFILE.formspreeUrl) {
      const body = encodeURIComponent(
        form.message + "\n\n" + form.name + " (" + form.email + ")",
      );
      window.location.href =
        "mailto:" +
        PROFILE.email +
        "?subject=" +
        encodeURIComponent("Portfolio message from " + form.name) +
        "&body=" +
        body;
      setStatus({ state: "ok", text: "Opening your email app…" });
      return;
    }

    setStatus({ state: "sending", text: "Sending…" });
    try {
      const res = await fetch(PROFILE.formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Message not sent. Please try again.");
      setForm({ name: "", email: "", message: "" });
      setStatus({ state: "ok", text: "Message sent. Thank you!" });
    } catch (err) {
      setStatus({ state: "error", text: err.message });
    }
  }

  return (
    <form className="contact-form" onSubmit={send}>
      <label>
        Name
        <input name="name" value={form.name} onChange={update} required />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          required
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows="5"
          value={form.message}
          onChange={update}
          required
        />
      </label>
      <button
        className="btn btn-primary"
        type="submit"
        disabled={status.state === "sending"}
      >
        Send message
      </button>
      <p className={"status " + status.state} role="status">
        {status.text}
      </p>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

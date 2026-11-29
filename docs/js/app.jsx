// Two React components: a filterable project list and a contact form.
// Everything else on the page is plain HTML.
const { useState, useEffect } = React;

// Contact form settings:
// 1. Make a free form at formspree.io and paste its URL below, or
// 2. leave FORMSPREE_URL empty and the form opens the visitor's email app.
const FORMSPREE_URL = ""; // e.g. "https://formspree.io/f/abcdwxyz"
const EMAIL = "your-email@example.com"; // change to your email

function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("projects.json")
      .then((r) => r.json())
      .then(setProjects)
      .catch(() => setError(true));
  }, []);

  if (error) return <p className="muted">Projects could not load. Please refresh the page.</p>;

  const types = ["All", ...new Set(projects.map((p) => p.type))];
  const shown = filter === "All" ? projects : projects.filter((p) => p.type === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {types.map((t) => (
          <button key={t} className={"chip" + (t === filter ? " active" : "")}
                  aria-pressed={t === filter} onClick={() => setFilter(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {shown.map((p) => (
          <article className="project" key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="tags">{p.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </article>
        ))}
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
    if (!FORMSPREE_URL) {
      const body = encodeURIComponent(form.message + "\n\n" + form.name + " (" + form.email + ")");
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Portfolio message from " + form.name) + "&body=" + body;
      setStatus({ state: "ok", text: "Opening your email app…" });
      return;
    }
    setStatus({ state: "sending", text: "Sending…" });
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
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
      <label>Name<input name="name" value={form.name} onChange={update} required /></label>
      <label>Email<input name="email" type="email" value={form.email} onChange={update} required /></label>
      <label>Message<textarea name="message" rows="5" value={form.message} onChange={update} required /></label>
      <button className="btn btn-primary" type="submit" disabled={status.state === "sending"}>Send message</button>
      <p className={"status " + status.state} role="status">{status.text}</p>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById("projects-root")).render(<Projects />);
ReactDOM.createRoot(document.getElementById("contact-root")).render(<ContactForm />);

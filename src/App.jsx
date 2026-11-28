import { useState } from "react";
import { profile, about, facts, work, skills, education } from "./data.js";

function Nav({ dark, onToggle }) {
  return (
    <nav>
      <div className="wrap navrow">
        <a className="brand" href="#top">{profile.short}</a>
        <a className="l" href="#about">About</a>
        <a className="l" href="#work">Work</a>
        <a className="l" href="#skills">Skills</a>
        <a className="l" href="#education">Education</a>
        <a className="l" href="#contact">Contact</a>
        <button id="theme" type="button" onClick={onToggle} aria-label="Switch light or dark theme">◐</button>
      </div>
    </nav>
  );
}

function Hero() {
  const initials = profile.name.split(" ").filter((_, i, arr) => i === 0 || i === arr.length - 1).map((w) => w[0]).join("");
  return (
    <header className="hero">
      <div className="herotext">
        <span className="hello">{profile.greeting}</span>
        <h1>{profile.name}</h1>
        <p className="lede"><b>{profile.role}</b> {profile.intro}</p>
        <div className="btns">
          <a className="btn main" href="#contact">Send me a message</a>
          <a className="btn alt" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn alt" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <div className="portrait" aria-hidden={!profile.photo}>
        {profile.photo ? <img src={profile.photo} alt={`Photo of ${profile.name}`} /> : <span>{initials}</span>}
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About me</h2>
      <div className="about">
        {about.map((t) => <p key={t}>{t}</p>)}
      </div>
      <div className="facts">
        {facts.map((f) => (
          <div key={f.big}><strong>{f.big}</strong><span>{f.label}</span></div>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work">
      <h2>{work.title}</h2>
      <p className="sub">{work.subtitle}</p>
      <div className="grid">
        {work.projects.map((p) => (
          <article className="proj" key={p.name}>
            <h3>{p.name}</h3>
            <p className="tag">{p.tag}</p>
            <p>{p.text}</p>
            <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="intern"><b>As an intern:</b> {work.intern}</div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <p className="sub">The tools I use most.</p>
      <div className="skills">
        {skills.map((s) => (
          <div key={s.group}><b>{s.group}</b>{s.items}</div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <h2>Education and certificates</h2>
      <div className="edu">
        {education.map((e) => (
          <div key={e.title}><strong>{e.title}</strong><span>{e.text}</span></div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", text: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const { name, email, message } = form;
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim()) {
      setStatus({ state: "error", text: "Please fill in your name, a valid email and a message." });
      return;
    }
    if (!profile.formEndpoint) {
      setStatus({ state: "error", text: "The message box isn’t connected yet. Please message me on LinkedIn instead." });
      return;
    }
    setStatus({ state: "sending", text: "Sending…" });
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setForm({ name: "", email: "", message: "" });
      setStatus({ state: "ok", text: `Thanks, ${name.trim()}! Your message has been sent.` });
    } catch {
      setStatus({ state: "error", text: "Sorry, that didn’t send. Please try again or message me on LinkedIn." });
    }
  }

  return (
    <section id="contact">
      <h2>Get in touch</h2>
      <p className="sub">Have a role, a project or a question? Write to me here.</p>
      <form onSubmit={submit} noValidate>
        <label>Your name<input value={form.name} onChange={set("name")} autoComplete="name" required /></label>
        <label>Your email<input type="email" value={form.email} onChange={set("email")} autoComplete="email" required /></label>
        <label>Message<textarea value={form.message} onChange={set("message")} required /></label>
        <button className="btn main" type="submit" disabled={status.state === "sending"}>Send message</button>
        {status.text && <div className={`out ${status.state}`} role="status">{status.text}</div>}
      </form>
      <div className="social">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
      </div>
    </section>
  );
}

export default function App() {
  const [dark, setDark] = useState(
    () => window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  return (
    <div data-theme={dark ? "dark" : "light"}>
      <Nav dark={dark} onToggle={() => setDark(!dark)} />
      <main className="wrap" id="top">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </div>
  );
}

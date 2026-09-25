"use client";

import { FormEvent, useState } from "react";

type Fields = {
  name: string;
  email: string;
  scope: string;
  timeline: string;
};

const empty: Fields = {
  name: "",
  email: "",
  scope: "",
  timeline: "1–3 months",
};

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (fields.name.trim().length < 2) {
      setError("Add your name so the note has a sender.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      setError("Add a valid email so a reply has somewhere to go.");
      return;
    }
    if (fields.scope.trim().length < 12) {
      setError("Share a little more about the scope and timeline.");
      return;
    }
    setError("");
    const notes = JSON.parse(sessionStorage.getItem("project-notes") ?? "[]") as Fields[];
    notes.push(fields);
    sessionStorage.setItem("project-notes", JSON.stringify(notes));
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <h3>Brief noted.</h3>
        <p>
          Thanks, {fields.name}. Your {fields.timeline.toLowerCase()} brief is recorded for this session.
        </p>
        <div className="hero-actions">
          <button className="action-button" type="button" onClick={() => setSent(false)}>
            Write another note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>Name</span>
        <input value={fields.name} onChange={(event) => update("name", event.target.value)} name="name" autoComplete="name" />
      </label>
      <label className="field">
        <span>Email</span>
        <input
          value={fields.email}
          onChange={(event) => update("email", event.target.value)}
          name="email"
          type="email"
          autoComplete="email"
        />
      </label>
      <label className="field">
        <span>Timeline</span>
        <select value={fields.timeline} onChange={(event) => update("timeline", event.target.value)} name="timeline">
          <option>2–4 weeks</option>
          <option>1–3 months</option>
          <option>3–6 months</option>
          <option>Ongoing</option>
        </select>
      </label>
      <label className="field">
        <span>Scope</span>
        <textarea
          value={fields.scope}
          onChange={(event) => update("scope", event.target.value)}
          name="scope"
          placeholder="What are you building, and what does a good launch look like?"
        />
      </label>
      {error ? <p className="field-error">{error}</p> : null}
      <button className="action-button action-button--solid" type="submit">
        Send
      </button>
    </form>
  );
}

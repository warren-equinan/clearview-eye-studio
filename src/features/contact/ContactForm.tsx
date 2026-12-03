"use client";
import { useState, type FormEvent } from "react";
import { validateContact, type ContactErrors } from "./validation";
export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = validateContact({ name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""), message: String(data.get("message") ?? "") });
    setErrors(result);
    setSubmitted(Object.keys(result).length === 0);
  }
  return <form className="form" onSubmit={submit} noValidate>
    <label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}/>{errors.name && <p className="error" id="name-error">{errors.name}</p>}
    <label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}/>{errors.email && <p className="error" id="email-error">{errors.email}</p>}
    <label htmlFor="message">Message</label><textarea id="message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}/>{errors.message && <p className="error" id="message-error">{errors.message}</p>}
    <button className="button" type="submit">Submit demo message</button>
    {submitted && <p role="status" className="notice">Demo form validated. No message was sent or stored.</p>}
  </form>;
}

"use client";
import { useActionState } from "react";
import { submitForm, type FormState } from "@/app/actions/forms";

function useForm() {
  return useActionState<FormState, FormData>(submitForm, {});
}

const Honeypot = () => (
  <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
);

function Field({ name, label, state, type = "text", auto, required, rows, children }:
  { name: string; label: string; state: FormState; type?: string; auto?: string; required?: boolean; rows?: number; children?: React.ReactNode }) {
  const err = state.errors?.[name];
  const id = `f-${name}`;
  const common = { id, name, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-e` : undefined, required };
  return (
    <label htmlFor={id}>
      {label}
      {children ? <select {...common}>{children}</select>
        : rows ? <textarea {...common} rows={rows} />
        : <input {...common} type={type} autoComplete={auto} />}
      {err ? <span className="f-err" id={`${id}-e`}>{err}</span> : null}
    </label>
  );
}

function Status({ state }: { state: FormState }) {
  if (!state.message) return <p className="f-note" role="status" aria-live="polite" />;
  return <p className={state.ok ? "ok" : "bad"} role="status" aria-live="polite">{state.message}</p>;
}

export function ContactForm({ topics }: { topics?: string[] }) {
  const [state, action, pending] = useForm();
  if (state.ok) return <div className="form"><Status state={state} /></div>;
  return (
    <form className="form" action={action} noValidate>
      <input type="hidden" name="kind" value="contact" />
      <Honeypot />
      <div className="f2">
        <Field name="name" label="Your name" state={state} auto="name" required />
        <Field name="email" label="Email" type="email" state={state} auto="email" />
      </div>
      <Field name="phone" label="Phone or WhatsApp (optional)" type="tel" state={state} auto="tel" />
      <Field name="topic" label="I want to" state={state}>
        {(topics || ["Ask a question", "Volunteer", "Partner with you", "Join a parents’ group", "Talk about a donation"]).map(t => <option key={t}>{t}</option>)}
      </Field>
      <Field name="message" label="Message" state={state} rows={5} required />
      <button className="btn btn--blue" type="submit" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
      <Status state={state} />
    </form>
  );
}

export function VolunteerForm() {
  const [state, action, pending] = useForm();
  if (state.ok) return <div className="form"><Status state={state} /></div>;
  return (
    <form className="form" action={action} noValidate>
      <input type="hidden" name="kind" value="volunteer" />
      <Honeypot />
      <div className="f2">
        <Field name="name" label="Your name" state={state} auto="name" required />
        <Field name="phone" label="Phone or WhatsApp" type="tel" state={state} auto="tel" />
      </div>
      <Field name="email" label="Email" type="email" state={state} auto="email" />
      <Field name="topic" label="I can help with" state={state}>
        {["Events and awareness days", "Sport and play", "Health and therapy", "Teaching and tutoring", "Photos, video and social media", "Something else"].map(t => <option key={t}>{t}</option>)}
      </Field>
      <Field name="message" label="Tell us about yourself and when you are free" state={state} rows={4} />
      <button className="btn btn--blue" type="submit" disabled={pending}>{pending ? "Sending…" : "Offer to volunteer"}</button>
      <Status state={state} />
    </form>
  );
}

export function PartnerForm() {
  const [state, action, pending] = useForm();
  if (state.ok) return <div className="form"><Status state={state} /></div>;
  return (
    <form className="form" action={action} noValidate>
      <input type="hidden" name="kind" value="partner" />
      <Honeypot />
      <div className="f2">
        <Field name="name" label="Your name" state={state} auto="name" required />
        <Field name="organisation" label="Organisation" state={state} auto="organization" />
      </div>
      <div className="f2">
        <Field name="email" label="Email" type="email" state={state} auto="email" />
        <Field name="phone" label="Phone" type="tel" state={state} auto="tel" />
      </div>
      <Field name="message" label="How would you like to work with us?" state={state} rows={4} />
      <button className="btn btn--blue" type="submit" disabled={pending}>{pending ? "Sending…" : "Start a conversation"}</button>
      <Status state={state} />
    </form>
  );
}

export function PledgeForm({ currency, amounts, initialAmount, initialFrequency }: { currency: string; amounts: number[]; initialAmount?: string; initialFrequency?: string }) {
  const pick = initialAmount && (initialAmount === "other" || amounts.includes(Number(initialAmount))) ? initialAmount : String(amounts[1] ?? amounts[0]);
  const [state, action, pending] = useForm();
  if (state.ok) return <div className="form"><Status state={state} /></div>;
  return (
    <form className="form" action={action} noValidate>
      <input type="hidden" name="kind" value="donate" />
      <Honeypot />
      <fieldset style={{ border: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 10 }}>
        <legend style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>How much would you like to give?</legend>
        <span className="seg">
          <label><input type="radio" name="frequency" value="Once" defaultChecked={initialFrequency !== "Monthly"} /><span>Once</span></label>
          <label><input type="radio" name="frequency" value="Monthly" defaultChecked={initialFrequency === "Monthly"} /><span>Monthly</span></label>
        </span>
        {amounts.map((a, i) => (
          <label className="amt" key={a}><input type="radio" name="amount" value={`${currency} ${a.toLocaleString("en-GB")}`} defaultChecked={String(a) === pick} /><span>{currency} {a.toLocaleString("en-GB")}</span></label>
        ))}
        <label className="amt"><input type="radio" name="amount" value="Other amount" defaultChecked={pick === "other"} /><span>Other</span></label>
      </fieldset>
      <div className="f2">
        <Field name="name" label="Your name" state={state} auto="name" required />
        <Field name="phone" label="Phone or WhatsApp" type="tel" state={state} auto="tel" />
      </div>
      <Field name="email" label="Email" type="email" state={state} auto="email" />
      <Field name="message" label="Anything you want us to know (optional)" state={state} rows={3} />
      <button className="btn btn--blue" type="submit" disabled={pending}>{pending ? "Sending…" : "Pledge my gift"}</button>
      <Status state={state} />
    </form>
  );
}

export function NewsletterForm({ title }: { title: string }) {
  const [state, action, pending] = useForm();
  return (
    <form className="news" action={action} noValidate>
      <input type="hidden" name="kind" value="newsletter" />
      <Honeypot />
      <label htmlFor="nl">{title}</label>
      <div>
        <input id="nl" name="email" type="email" placeholder="you@example.com" autoComplete="email" required aria-invalid={state.errors?.email ? true : undefined} />
        <button className="btn btn--sun" type="submit" disabled={pending}>{pending ? "Adding…" : "Subscribe"}</button>
      </div>
      <p className="f-note" role="status" aria-live="polite" style={{ color: "#fff", marginTop: 8 }}>{state.errors?.email || state.message || ""}</p>
    </form>
  );
}

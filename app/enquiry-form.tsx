"use client";

import { useState, type FormEvent } from "react";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function EnquiryForm({ residences }: { residences: string[] }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const next: Errors = {};
    if (name.length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "A few words about what you seek, please.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
      e.currentTarget.reset();
    }
  }

  if (sent) {
    return (
      <div className="border border-gold/40 p-10 text-center">
        <p className="font-serif text-3xl italic">Thank you.</p>
        <p className="mt-3 text-sm text-bone/70">
          Your enquiry has been noted. (This is a portfolio piece — no message was sent.)
        </p>
        <button onClick={() => setSent(false)} className="mt-6 text-xs uppercase tracking-[0.3em] text-gold hover:text-bone">
          Send another
        </button>
      </div>
    );
  }

  const field =
    "w-full bg-transparent border-b border-bone/25 py-3 text-bone placeholder:text-bone/40 outline-none focus:border-gold transition-colors";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      <div>
        <input name="name" placeholder="Full name" className={field} aria-invalid={!!errors.name} />
        {errors.name && <p className="mt-2 text-xs text-gold">{errors.name}</p>}
      </div>
      <div>
        <input name="email" type="email" placeholder="Email address" className={field} aria-invalid={!!errors.email} />
        {errors.email && <p className="mt-2 text-xs text-gold">{errors.email}</p>}
      </div>
      <select name="residence" defaultValue="" className={`${field} [&>option]:text-ink`}>
        <option value="">Residence of interest (optional)</option>
        {residences.map((r) => (
          <option key={r}>{r}</option>
        ))}
      </select>
      <div>
        <textarea name="message" rows={4} placeholder="Tell us what you are looking for" className={`${field} resize-none`} aria-invalid={!!errors.message} />
        {errors.message && <p className="mt-2 text-xs text-gold">{errors.message}</p>}
      </div>
      <button type="submit" className="mt-2 justify-self-start bg-gold px-10 py-4 text-xs uppercase tracking-[0.3em] text-ink transition-colors hover:bg-bone">
        Request a private viewing
      </button>
    </form>
  );
}

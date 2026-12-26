import { useState, type FormEvent } from "react";
import { Mail, Check } from "lucide-react";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  }

  return (
    <Section id="follow">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-gradient-to-b from-surface-2 to-surface p-8 text-center sm:p-12">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-accent text-slate-950">
              <Mail size={22} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Get the daily crypto term in your inbox
            </h2>
            <p className="mt-2 text-sm text-muted">
              One concept a day. Two-minute read. Unsubscribe anytime.
            </p>

            {done ? (
              <p
                role="status"
                className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent ring-1 ring-accent/30"
              >
                <Check size={16} aria-hidden="true" />
                You're in! Check your inbox tomorrow morning.
              </p>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!error}
                  aria-describedby={error ? "email-error" : undefined}
                  className="w-full rounded-full border border-border bg-bg px-5 py-3 text-sm text-text placeholder:text-muted focus:border-primary"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-accent-hover"
                >
                  Subscribe
                </button>
              </form>
            )}

            {error && (
              <p id="email-error" role="alert" className="mt-3 text-xs text-red-400">
                {error}
              </p>
            )}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

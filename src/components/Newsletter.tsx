import { useState, type FormEvent } from "react";
import { Mail, Check } from "lucide-react";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

const GOOGLE_FORM_ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdYHkfT74uMPxTmAmGd_gFYsxIgCMJ_nBj3PwcMIQp65YsA-g/formResponse";
const NAME_ENTRY_ID = "entry.2103031431";
const EMAIL_ENTRY_ID = "entry.1797853283";

export function Newsletter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!valid) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const formData = new URLSearchParams();
      formData.append(NAME_ENTRY_ID, trimmedName);
      formData.append(EMAIL_ENTRY_ID, trimmedEmail);

      await fetch(GOOGLE_FORM_ACTION_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });

      setDone(true);
      setName("");
      setEmail("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
                className="mx-auto mt-6 flex max-w-lg flex-col gap-3"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="newsletter-name" className="sr-only">
                      Your name
                    </label>
                    <input
                      id="newsletter-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={!!error && !name.trim()}
                      aria-describedby={error ? "newsletter-error" : undefined}
                      disabled={submitting}
                      className="w-full rounded-full border border-border bg-bg px-5 py-3 text-sm text-text placeholder:text-muted focus:border-primary disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={!!error && !!name.trim()}
                      aria-describedby={error ? "newsletter-error" : undefined}
                      disabled={submitting}
                      className="w-full rounded-full border border-border bg-bg px-5 py-3 text-sm text-text placeholder:text-muted focus:border-primary disabled:opacity-60"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            )}

            {error && (
              <p id="newsletter-error" role="alert" className="mt-3 text-xs text-red-400">
                {error}
              </p>
            )}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { steps } from "../data/content";

export function HowItWorks() {
  return (
    <Section id="about" className="bg-surface/30">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              How it works
            </h2>
            <p className="mt-3 text-muted">Three tiny steps. That's the whole system.</p>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.step}>
              <Reveal delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border bg-bg p-6">
                  <span className="text-3xl font-extrabold text-accent/90">{s.step}</span>
                  <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

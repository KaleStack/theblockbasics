import { MessageCircleOff, Timer, HeartHandshake, BadgeCheck } from "lucide-react";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { benefits } from "../data/content";

const icons = {
  "message-circle-off": MessageCircleOff,
  timer: Timer,
  "heart-handshake": HeartHandshake,
  "badge-check": BadgeCheck,
};

export function Benefits() {
  return (
    <Section className="bg-surface/30">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Why learn with us
            </h2>
            <p className="mt-3 text-muted">
              Built for total beginners. Designed to respect your time.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => {
            const Icon = icons[b.icon as keyof typeof icons];
            return (
              <li key={b.title}>
                <Reveal delay={i * 0.05}>
                  <div className="h-full rounded-2xl border border-border bg-bg p-6">
                    <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-bold">{b.title}</h3>
                    <p className="mt-1 text-sm text-muted">{b.desc}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

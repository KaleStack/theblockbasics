import { Layers, Shield, Wallet, Coins, Pickaxe } from "lucide-react";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { topics } from "../data/content";

const icons = {
  layers: Layers,
  shield: Shield,
  wallet: Wallet,
  coins: Coins,
  pickaxe: Pickaxe,
};

export function Topics() {
  return (
    <Section id="topics">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Curriculum & Topics
            </h2>
            <p className="mt-3 text-muted">
              Explore key pillars of blockchain and cryptocurrency, structured into daily 60-second shorts.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t, i) => {
            const Icon = icons[t.icon as keyof typeof icons] || Layers;
            return (
              <li key={t.title}>
                <Reveal delay={i * 0.05}>
                  <article className="group h-full flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:bg-surface-2">
                    <div>
                      <span className="grid size-12 place-items-center rounded-xl bg-bg text-accent ring-1 ring-border">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-bold">{t.title}</h3>
                      <p className="mt-1 text-sm text-muted">{t.desc}</p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-3">
                      <span className="text-xs font-semibold text-accent">
                        {t.count}
                      </span>
                      <a
                        href="#reels"
                        className="text-xs font-semibold text-primary transition group-hover:underline"
                      >
                        Watch Shorts →
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

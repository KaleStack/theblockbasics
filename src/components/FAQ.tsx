import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { faqs } from "../data/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Questions? Answered.
              </h2>
              <p className="mt-3 text-muted">
                Everything a total beginner might ask before hitting follow.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="divide-y divide-border rounded-2xl border border-border bg-surface">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      className="cursor-pointer flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-text sm:text-base">
                        {f.q}
                      </span>
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bg text-accent">
                        {isOpen ? (
                          <Minus size={14} aria-hidden="true" />
                        ) : (
                          <Plus size={14} aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${i}`}
                      hidden={!isOpen}
                      className="px-5 pb-4 text-sm text-muted"
                    >
                      {f.a}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

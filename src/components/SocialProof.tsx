import { Youtube, Sparkles, Video, Eye } from "lucide-react";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { channelInfo, shortsList } from "../data/content";

export function SocialProof() {
  return (
    <section aria-label="Channel highlights" className="border-y border-border/60 bg-surface/40">
      <Container>
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 py-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-red-600/10 text-red-500 ring-1 ring-red-500/20">
                <Youtube size={20} />
              </span>
              <div>
                <p className="text-sm font-bold text-text">
                  {channelInfo.name} <span className="text-xs font-normal text-muted">({channelInfo.handle})</span>
                </p>
                <p className="text-xs text-muted">
                  Dedicated to making cryptocurrency and Web3 plain and simple
                </p>
              </div>
            </div>

            <ul className="flex flex-wrap items-center justify-center gap-6 text-xs text-text">
              <li className="flex items-center gap-1.5 font-medium">
                <Video size={15} className="text-accent" />
                <span className="font-extrabold">{shortsList.length}+</span> Daily Shorts
              </li>
              <li className="flex items-center gap-1.5 font-medium">
                <Eye size={15} className="text-accent" />
                <span className="font-extrabold">2,500+</span> Total Views
              </li>
              <li className="flex items-center gap-1.5 font-medium">
                <Sparkles size={15} className="text-accent" />
                <span className="font-extrabold">100%</span> Beginner Focused
              </li>
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

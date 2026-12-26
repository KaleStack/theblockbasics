import { motion, useReducedMotion } from "framer-motion";
import { Play, ArrowRight, Youtube, CheckCircle2 } from "lucide-react";
import { Container } from "./ui/Container";
import { channelInfo, shortsList } from "../data/content";

export function Hero() {
  const reduce = useReducedMotion();
  const featured = shortsList[0]; // Mining or Blockchain

  const float = (delay: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -10, 0] },
          transition: { duration: 5, repeat: Infinity, delay, ease: "easeInOut" as const },
        };

  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 lg:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/20,transparent_60%)]"
      />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
              <span className="size-2 rounded-full bg-red-500 animate-pulse" aria-hidden="true" />
              <span>Official Shorts Series by <strong className="text-text">{channelInfo.name}</strong></span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Crypto Made Simple.{" "}
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                One Word at a Time.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">
              {channelInfo.subheading}
            </p>

            {/* Quick value badges */}
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-accent" /> Daily 60s Shorts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-accent" /> 0% Confusing Jargon
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-accent" /> 100% Free Forever
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#reels"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-accent-hover cursor-pointer"
              >
                <Play size={16} aria-hidden="true" />
                Explore Daily Shorts ({shortsList.length})
              </a>
              <a
                href={channelInfo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-6 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
              >
                <Youtube size={16} className="text-red-500" />
                Subscribe on YouTube
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-xs text-muted">
              Educational content only — not financial advice. No token shilling or paid schemes.
            </p>
          </div>

          {/* Interactive Phone Mockup */}
          <div className="relative mx-auto w-full max-w-sm">
            <motion.div
              {...float(0)}
              className="cursor-pointer relative mx-auto aspect-[9/16] w-64 overflow-hidden rounded-[2rem] border border-border bg-gradient-to-b from-surface-2 to-surface shadow-2xl shadow-black/60 sm:w-72"
            >
              {/* Speaker Bar */}
              <div className="absolute inset-x-0 top-0 z-20 flex justify-center pt-3">
                <span className="h-1.5 w-16 rounded-full bg-border" aria-hidden="true" />
              </div>

              {/* Background Thumbnail */}
              <img
                src={featured.thumbnail}
                alt={featured.title}
                className="absolute inset-0 h-full w-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/30" />

              <div className="relative z-10 flex h-full flex-col justify-between p-5 pt-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={channelInfo.avatar}
                      alt={channelInfo.name}
                      className="size-6 rounded-full border border-border"
                    />
                    <span className="text-[11px] font-semibold text-text">
                      {channelInfo.handle}
                    </span>
                  </div>

                  <span className="inline-block rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-slate-950">
                    EP {featured.episode} · {featured.tag.toUpperCase()}
                  </span>
                  <p className="text-lg font-bold leading-tight text-text">
                    {featured.title}
                  </p>
                  <p className="text-xs text-muted line-clamp-3">
                    {featured.summary}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center my-auto">
                  <a
                    href="#reels"
                    className="cursor-pointer grid size-14 place-items-center rounded-full bg-accent text-slate-950 shadow-xl transition hover:scale-110 hover:bg-accent-hover"
                    aria-label={`Play ${featured.title}`}
                  >
                    <Play size={24} fill="currentColor" className="ml-1" />
                  </a>
                  <span className="mt-2 text-[10px] font-medium text-muted">Tap to watch</span>
                </div>

                <div className="space-y-1.5">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-border">
                    <div className="h-full w-4/5 bg-accent" />
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-muted">{featured.duration}</span>
                    <span className="font-bold text-text">{featured.views}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <div
              aria-hidden="true"
              className="absolute -bottom-6 left-1/2 -z-10 h-24 w-48 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

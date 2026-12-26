import { useState } from "react";
import { Play, ExternalLink, X, Youtube, RefreshCw, Sparkles } from "lucide-react";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { type ShortReel, channelInfo } from "../data/content";
import { useEpisodes } from "../hooks/useEpisodes";

export function SampleReels() {
  const [activeReel, setActiveReel] = useState<ShortReel | null>(null);
  const { episodes, isLiveSyncing, hasNewLiveEpisodes, refreshEpisodes } = useEpisodes();

  return (
    <Section id="reels">
      <Container>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-text">
                  <Youtube size={14} className="text-red-500" aria-hidden="true" />
                  Live YouTube Shorts Feed
                </div>
                {hasNewLiveEpisodes && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-slate-950 animate-pulse">
                    <Sparkles size={11} /> New Episode Added!
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Crypto Word of the Day
              </h2>
              <p className="mt-2 max-w-xl text-muted">
                Daily 60-second shorts from <span className="font-semibold text-text">@theblockbasics</span>. Automatically updated as soon as a new short is published.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => refreshEpisodes()}
                disabled={isLiveSyncing}
                title="Check for new uploaded shorts"
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-2 text-xs font-medium text-muted transition hover:bg-surface-2 hover:text-text disabled:opacity-50"
              >
                <RefreshCw size={13} className={isLiveSyncing ? "animate-spin text-accent" : ""} />
                <span>{isLiveSyncing ? "Checking Feed..." : "Check New"}</span>
              </button>

              <a
                href={channelInfo.shortsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition hover:bg-surface-2 hover:text-primary-hover"
              >
                Shorts ({episodes.length})
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Reel Cards Grid */}
        <div
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          role="list"
          aria-label="Recent video reels from The Block Basics"
        >
          {episodes.map((r, i) => (
            <div key={r.id} role="listitem">
              <Reveal delay={Math.min(i * 0.04, 0.4)}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-black/40">
                  {/* Thumbnail / Video Preview Area */}
                  <div
                    onClick={() => setActiveReel(r)}
                    className="relative aspect-[9/16] w-full overflow-hidden bg-surface-2 cursor-pointer"
                  >
                    <img
                      src={r.thumbnail}
                      alt={r.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent opacity-90" />

                    {/* Top Badges */}
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
                      <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-slate-950 shadow">
                        EP {r.episode || "NEW"}
                      </span>
                      <span className="rounded-full bg-black/85 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-md backdrop-blur-md border border-white/20">
                        {r.views}
                      </span>
                    </div>

                    {/* Center Play Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveReel(r);
                      }}
                      aria-label={`Watch ${r.title}`}
                      className="cursor-pointer absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-accent text-slate-950 shadow-xl transition-all duration-200 group-hover:scale-110 hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <Play size={24} fill="currentColor" className="ml-1" />
                    </button>

                    {/* Bottom Metadata */}
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                        {r.term}
                      </span>
                      <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-text">
                        {r.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs text-muted">
                        {r.summary}
                      </p>
                    </div>
                  </div>

                  {/* Quick Card Action */}
                  <div className="flex items-center justify-between border-t border-border/80 px-4 py-2.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveReel(r)}
                      className="cursor-pointer font-semibold text-accent hover:underline"
                    >
                      Watch Here
                    </button>
                    <a
                      href={r.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${r.title} on YouTube`}
                      className="inline-flex items-center gap-1 text-muted hover:text-text cursor-pointer"
                    >
                      YouTube <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>

        {/* Modal Player */}
        {activeReel && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm cursor-pointer"
            onClick={() => setActiveReel(null)}
          >
            <div
              className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-accent">
                    Episode {activeReel.episode}: {activeReel.term}
                  </span>
                  <h4 className="line-clamp-1 text-sm font-bold text-text">
                    {activeReel.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  className="cursor-pointer rounded-lg p-1 text-muted transition hover:bg-surface-2 hover:text-text"
                  aria-label="Close video player"
                >
                  <X size={20} />
                </button>
              </div>

              {/* YouTube Shorts Embed */}
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeReel.videoId}?autoplay=1&rel=0`}
                  title={activeReel.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-bold text-text bg-surface-2 px-2.5 py-1 rounded-full border border-border">
                  {activeReel.views}
                </span>
                <a
                  href={activeReel.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:underline cursor-pointer"
                >
                  Open in YouTube Shorts <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}

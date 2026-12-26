import { Globe, Youtube, ExternalLink } from "lucide-react";
import { Container } from "./ui/Container";
import { channelInfo, socials } from "../data/content";

function SocialIcon({ name }: { name: (typeof socials)[number]["name"] }) {
  switch (name) {
    case "Website":
      return <Globe size={16} aria-hidden="true" />;
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.12 22 16.99 22 12Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case "Pinterest":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.88 3.14-4.59 0-2.4-1.72-4.08-4.18-4.08-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.62-6.06 3.48 0 6.18 2.48 6.18 5.79 0 3.46-2.18 6.24-5.21 6.24-1.02 0-1.97-.53-2.3-1.15l-.63 2.38c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2Z" />
        </svg>
      );
    case "Threads":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path d="M12.19 2C6.8 2 2.6 5.95 2.6 12s4.2 10 9.59 10c2.99 0 5.53-1.2 7.21-3.1l-1.56-1.45c-1.35 1.48-3.36 2.4-5.65 2.4-4.2 0-7.43-3.05-7.43-7.85s3.23-7.85 7.43-7.85c3.47 0 5.83 1.93 6.53 5.21l2.12-.44C19.86 4.74 16.59 2 12.19 2Zm.2 6.08c-2.02 0-3.77.82-4.74 2.2l1.64 1.15c.63-.86 1.72-1.35 2.95-1.35 1.49 0 2.38.75 2.52 2.02-.64-.14-1.35-.21-2.12-.21-2.71 0-4.53 1.32-4.53 3.31 0 1.88 1.56 3.12 3.74 3.12 1.88 0 3.32-.85 4.02-2.25.55.44.9 1.07.9 1.93v.38h2.06v-.51c0-1.69-.82-2.99-2.18-3.73.11-.52.17-1.08.17-1.68 0-2.73-1.78-4.38-4.43-4.38Zm-.47 8.33c-1.04 0-1.73-.47-1.73-1.19 0-.82.91-1.36 2.51-1.36.73 0 1.41.08 1.99.23-.23 1.45-1.31 2.32-2.77 2.32Z" />
        </svg>
      );
    case "YouTube":
      return <Youtube size={16} aria-hidden="true" />;
  }
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-surface/40">
      <Container>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2.5 font-bold">
              <img
                src={channelInfo.avatar}
                alt=""
                aria-hidden="true"
                className="size-8 rounded-lg border border-border object-cover"
              />
              <span className="text-text font-extrabold">{channelInfo.name}</span>
            </a>
            <p className="mt-3 max-w-sm text-sm text-muted">
              {channelInfo.tagline} {channelInfo.subheading}
            </p>
            <div className="mt-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
                Follow us
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {socials.map((s) => {
                  const isYouTube = s.name === "YouTube";
                  return (
                    <li key={s.name}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.name}: ${s.handle}`}
                        title={s.handle}
                        className={
                          isYouTube
                            ? "inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700 cursor-pointer"
                            : "inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3.5 py-2 text-xs font-medium text-text transition hover:border-primary hover:text-primary cursor-pointer"
                        }
                      >
                        <SocialIcon name={s.name} />
                        <span>{s.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-sm font-semibold text-text">Content & Links</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a href="#reels" className="hover:text-text">
                  Daily Shorts
                </a>
              </li>
              <li>
                <a href="#topics" className="hover:text-text">
                  Curriculum Topics
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-text">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-text">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href={channelInfo.shortsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  YouTube Shorts Tab <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-text">Disclaimer</h2>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {channelInfo.name} provides educational content only and does not constitute
              financial, investment, or legal advice. Always do your own research before
              interacting with digital assets or blockchain protocols.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border/60 py-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {channelInfo.name}. All rights reserved.</p>
          <p>Built for curious beginners learning Web3.</p>
        </div>
      </Container>
    </footer>
  );
}

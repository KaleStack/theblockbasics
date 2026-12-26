import { Youtube, ExternalLink } from "lucide-react";
import { Container } from "./ui/Container";
import { channelInfo } from "../data/content";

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
            <div className="mt-5 flex items-center gap-3">
              <a
                href={channelInfo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 cursor-pointer shadow-md"
              >
                <Youtube size={16} aria-hidden="true" />
                Visit @theblockbasics on YouTube
                <ExternalLink size={12} aria-hidden="true" />
              </a>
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
                  YouTube Shorts Tab <ExternalLink size={12} />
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

import { useState } from "react";
import { Menu, X, Youtube } from "lucide-react";
import { Container } from "./ui/Container";
import { channelInfo } from "../data/content";
import { ThemeToggle } from "./ui/ThemeToggle";

const links = [
  { href: "#reels", label: "Shorts" },
  { href: "#topics", label: "Topics" },
  { href: "#about", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/80 backdrop-blur supports-[backdrop-filter]:bg-bg/60">
      <Container>
        <nav
          aria-label="Primary"
          className="flex h-16 items-center justify-between"
        >
          <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight">
            <img
              src={channelInfo.avatar}
              alt=""
              aria-hidden="true"
              className="size-8 rounded-lg border border-border object-cover"
            />
            <span className="text-text font-extrabold">{channelInfo.name}</span>
            <span className="hidden sm:inline-block rounded-md bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted border border-border">
              {channelInfo.handle}
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-muted transition-colors hover:text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a
              href={channelInfo.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 shadow-md cursor-pointer"
            >
              <Youtube size={16} />
              Subscribe
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="cursor-pointer grid size-10 place-items-center rounded-lg text-text"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="pb-4 md:hidden">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface hover:text-text"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={channelInfo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
                >
                  <Youtube size={16} />
                  Subscribe on YouTube
                </a>
              </li>
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}

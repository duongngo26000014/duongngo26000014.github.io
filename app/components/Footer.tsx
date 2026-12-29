import { Link } from "react-router";

interface FooterProps {
  onOpenSummary: () => void;
}

export function Footer({ onOpenSummary }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-white/[0.06] bg-[#181615] text-[#D8D3CC]">
      <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* Top row: Brand + Quick Navigation + Colophon */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Brand & Availability */}
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 group focus:outline-none"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#E85322] transition-transform group-hover:scale-105">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 text-white"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="5" width="1.75" height="6" rx="0.875" fill="currentColor" />
                  <rect x="6.5" y="2.5" width="1.75" height="11" rx="0.875" fill="currentColor" />
                  <rect x="10.5" y="4.5" width="1.75" height="7" rx="0.875" fill="currentColor" />
                </svg>
              </span>
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F5F2EB]">
                Alex Rivera
              </span>
            </Link>

            <p className="max-w-sm text-xs leading-relaxed text-[#9A948D]">
              Independent designer crafting visual identities, digital products,
              and sound-reactive motion from Brooklyn, NY.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85322]" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#C8C2BA] uppercase">
                Available for select projects
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E8882] uppercase">
              Navigation
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  to="/"
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  Homepage
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/after-hours"
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  Project Archive (01–07)
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSummary}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors cursor-pointer"
                >
                  Practice Summary
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="group inline-flex items-center gap-1.5 text-[#9A948D] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  <span>Back to top</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 text-[#E85322]"
                  >
                    ↑
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Connect & Colophon */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E8882] uppercase">
              Connect &amp; Colophon
            </p>
            <div className="space-y-3">
              <a
                href="https://github.com/duongngo26000014"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F2EB] hover:border-[#E85322]/60 hover:bg-white/[0.08] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 text-[#F5F2EB]"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>github.com/duongngo26000014</span>
                <span aria-hidden="true" className="text-[#9A948D]">
                  ↗
                </span>
              </a>

              <p className="font-mono text-[11px] leading-relaxed text-[#8E8882]">
                Set in Inter, Newsreader &amp; IBM Plex Mono.
                <br />
                Edition Vol. 01 · Brooklyn, NY
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar: Copyright + Made with React */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[#8E8882]">
            © 2026 Alex Rivera. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#9A948D]">
            <span className="inline-flex items-center gap-1.5">
              <svg
                viewBox="-11.5 -10.23174 23 20.46348"
                className="h-3.5 w-3.5 text-[#E85322]"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                <g stroke="currentColor" strokeWidth="1.2">
                  <ellipse rx="11" ry="4.2" />
                  <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                  <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                </g>
              </svg>
              <span>Made with React</span>
            </span>
            <span aria-hidden="true" className="text-[#5C5650]">
              ·
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#7A746E] uppercase">
              VOL. 01
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

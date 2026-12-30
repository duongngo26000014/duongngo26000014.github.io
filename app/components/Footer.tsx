import { Link } from "react-router";
import { ArrowUp, ArrowUpRight, ShieldCheck } from "lucide-react";
import { ASSIGNMENTS } from "../data/portfolio";
import { textContent } from "../constants";

export function Footer() {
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
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#E85322] font-mono text-[10px] font-bold tracking-tight text-white transition-transform group-hover:scale-105">
                {textContent.site.logoMonogram}
              </span>
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F5F2EB]">
                {textContent.footer.brandName}
              </span>
            </Link>

            <p className="max-w-sm text-xs leading-relaxed text-[#9A948D]">
              {textContent.footer.brandBio}
            </p>

            {/* <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85322]" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#C8C2BA] uppercase">
              </span>
            </div> */}
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E8882] uppercase">
              {textContent.footer.navigationHeading}
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  to="/"
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkHomepage}
                </Link>
              </li>
              <li>
                <Link
                  to={`/assignments/${ASSIGNMENTS[0].id}`}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkVideo}
                </Link>
              </li>
              <li>
                <Link
                  to={`/assignments/${ASSIGNMENTS[1].id}`}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkAssignment1}
                </Link>
              </li>
              <li>
                <Link
                  to={`/assignments/${ASSIGNMENTS[2].id}`}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkAssignment2}
                </Link>
              </li>
              <li>
                <Link
                  to={`/assignments/${ASSIGNMENTS[3].id}`}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkAssignment3}
                </Link>
              </li>
              <li>
                <Link
                  to={`/assignments/${ASSIGNMENTS[4].id}`}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkAssignment4}
                </Link>
              </li>
              <li>
                <Link
                  to={`/assignments/${ASSIGNMENTS[5].id}`}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkAssignment5}
                </Link>
              </li>
              <li>
                <Link
                  to={`/assignments/${ASSIGNMENTS[6].id}`}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkAssignment6}
                </Link>
              </li>
              <li>
                <Link
                  to={`/assignments/${ASSIGNMENTS[7].id}`}
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkAssignment7}
                </Link>
              </li>
              <li>
                <Link
                  to="/summary"
                  className="text-[#D8D3CC] hover:text-[#E66B43] transition-colors"
                >
                  {textContent.footer.linkSummary}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="group inline-flex items-center gap-1.5 text-[#9A948D] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  <span>{textContent.footer.buttonBackToTop}</span>
                  <ArrowUp
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 text-[#E85322]"
                    aria-hidden="true"
                  />
                </button>
              </li>
            </ul>
          </div>

          {/* Connect & Colophon */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E8882] uppercase">
              {textContent.footer.connectHeading}
            </p>
            <div className="space-y-3">
              <a
                href={textContent.footer.githubUrl}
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
                <span>{textContent.footer.githubHandleLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9A948D]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: Copyright + Privacy notice */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[#8E8882]">
            {textContent.footer.copyrightText}
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs text-[#9A948D]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#E85322] shrink-0" aria-hidden="true" />
            <span>{textContent.footer.privacyNotice}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

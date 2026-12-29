import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { PROJECT_DROPDOWN_ITEMS } from "../data/portfolio";

interface NavbarProps {
  summaryOpen: boolean;
  onSelectSummary: () => void;
}

export function Navbar({ summaryOpen, onSelectSummary }: NavbarProps) {
  const { pathname } = useLocation();
  const isProjectsActive = pathname.startsWith("/projects");
  const isHomeActive = pathname === "/" && !summaryOpen;

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#181615] text-[#F5F2EB] border-b border-white/[0.06]">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand mark */}
        <Link
          to="/"
          onClick={() => {
            setDropdownOpen(false);
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 group focus:outline-none"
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
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F5F2EB]">
            ALEX RIVERA
          </span>
        </Link>

        {/* Center: Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1.5"
        >
          <Link
            to="/"
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isHomeActive
                ? "bg-[#332924] text-[#E66B43]"
                : "text-[#D8D3CC] hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            Homepage
          </Link>

          {/* Projects Dropdown (6 items) */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isProjectsActive && !summaryOpen
                  ? "bg-[#332924] text-[#E66B43]"
                  : dropdownOpen
                    ? "bg-white/10 text-white"
                    : "text-[#D8D3CC] hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              <span>Projects</span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="Projects menu"
                className="absolute left-1/2 mt-2 w-72 -translate-x-1/2 rounded-xl border border-white/10 bg-[#1F1C1A] p-1.5 shadow-2xl ring-1 ring-black/40"
              >
                {PROJECT_DROPDOWN_ITEMS.map((item) => {
                  const isCurrent = pathname === `/projects/${item.id}`;
                  return (
                    <Link
                      key={item.id}
                      role="menuitem"
                      to={`/projects/${item.id}`}
                      onClick={() => setDropdownOpen(false)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors group ${
                        isCurrent
                          ? "bg-white/[0.09]"
                          : "hover:bg-white/[0.07]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <div className="min-w-0">
                          <p
                            className={`truncate text-xs font-medium ${
                              isCurrent
                                ? "text-[#E66B43]"
                                : "text-[#F5F2EB] group-hover:text-white"
                            }`}
                          >
                            {item.title}
                          </p>
                          <p className="truncate text-[11px] text-[#9A948D]">
                            {item.category}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[10px] tracking-[0.12em] ml-3 shrink-0 ${
                          isCurrent
                            ? "text-[#E66B43]"
                            : "text-[#7D7770] group-hover:text-[#E66B43]"
                        }`}
                      >
                        {item.number}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectSummary();
              setDropdownOpen(false);
            }}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              summaryOpen
                ? "bg-[#332924] text-[#E66B43]"
                : "text-[#D8D3CC] hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            Summary
          </button>
        </nav>

        {/* Right: Monospace label (desktop) */}
        <div className="hidden lg:block font-mono text-[10px] tracking-[0.15em] text-[#8E8882] uppercase">
          INDEPENDENT DESIGN &nbsp;/&nbsp; VOL. 01
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center rounded-md p-2 text-[#D8D3CC] hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? (
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M3 5.5h14M3 10h14M3 14.5h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#1B1817] px-4 py-3 space-y-1">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
              isHomeActive
                ? "bg-[#332924] text-[#E66B43]"
                : "text-[#D8D3CC] hover:bg-white/[0.06]"
            }`}
          >
            Homepage
          </Link>

          <div>
            <button
              type="button"
              aria-expanded={mobileProjectsOpen}
              onClick={() => setMobileProjectsOpen((prev) => !prev)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium ${
                isProjectsActive
                  ? "bg-[#332924] text-[#E66B43]"
                  : "text-[#D8D3CC] hover:bg-white/[0.06]"
              }`}
            >
              <span>Projects</span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className={`h-4 w-4 transition-transform ${
                  mobileProjectsOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {mobileProjectsOpen && (
              <div className="mt-1 space-y-0.5 pl-3 border-l border-white/10 ml-3">
                {PROJECT_DROPDOWN_ITEMS.map((item) => (
                  <Link
                    key={item.id}
                    to={`/projects/${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs text-[#D8D3CC] hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium text-[#F5F2EB]">{item.title}</span>
                      <span className="text-[#8E8882]">· {item.category}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#7D7770]">
                      {item.number}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectSummary();
              setMobileMenuOpen(false);
            }}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
              summaryOpen
                ? "bg-[#332924] text-[#E66B43]"
                : "text-[#D8D3CC] hover:bg-white/[0.06]"
            }`}
          >
            Summary
          </button>

          <div className="pt-2 mt-2 border-t border-white/10 px-3 font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
            INDEPENDENT DESIGN / VOL. 01
          </div>
        </div>
      )}
    </header>
  );
}

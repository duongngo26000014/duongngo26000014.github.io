import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown, Image as ImageIcon, Menu, X } from "lucide-react";
import { ASSIGNMENT_DROPDOWN_ITEMS } from "../data/portfolio";
import { textContent } from "../constants";

export function Navbar() {
  const { pathname } = useLocation();
  const isAssignmentsActive = pathname.startsWith("/assignments");
  const isSummaryActive = pathname === "/summary";
  const isHomeActive = pathname === "/";

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAssignmentsOpen, setMobileAssignmentsOpen] = useState(false);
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
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#E85322] font-mono text-[10px] font-bold tracking-tight text-white transition-transform group-hover:scale-105">
            {textContent.site.logoMonogram}
          </span>
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F5F2EB]">
            {textContent.menu.brandName}
          </span>
        </Link>

        {/* Center: Desktop navigation */}
        <nav
          aria-label={textContent.menu.primaryNavAriaLabel}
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
            {textContent.menu.homepage}
          </Link>

          {/* Assignments Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isAssignmentsActive
                  ? "bg-[#332924] text-[#E66B43]"
                  : dropdownOpen
                    ? "bg-white/10 text-white"
                    : "text-[#D8D3CC] hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              <span>{textContent.menu.assignments}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label={textContent.menu.assignmentsMenuAriaLabel}
                className="absolute left-1/2 mt-2 w-[28rem] max-w-[92vw] -translate-x-1/2 rounded-xl border border-white/10 bg-[#1F1C1A] p-1.5 shadow-2xl ring-1 ring-black/40"
              >
                {ASSIGNMENT_DROPDOWN_ITEMS.map((item) => {
                  const isCurrent = pathname === `/assignments/${item.id}`;
                  return (
                    <Link
                      key={item.id}
                      role="menuitem"
                      to={`/assignments/${item.id}`}
                      onClick={() => setDropdownOpen(false)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors group ${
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
                          <div className="flex flex-wrap items-center gap-2">
                            <p
                              className={`text-xs font-medium leading-snug ${
                                isCurrent
                                  ? "text-[#E66B43]"
                                  : "text-[#F5F2EB] group-hover:text-white"
                              }`}
                            >
                              {item.title}
                            </p>
                            {item.streamNote && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#E85322]/35 bg-[#E85322]/20 px-2 py-0.5 font-mono text-[9px] font-medium tracking-[0.06em] text-[#F38C6B] uppercase">
                                <ImageIcon className="h-2.5 w-2.5" aria-hidden="true" />
                                <span>{item.streamNote}</span>
                              </span>
                            )}
                          </div>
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
                        {item.youtubeId ? textContent.video.badge : item.number}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            to="/summary"
            onClick={() => setDropdownOpen(false)}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isSummaryActive
                ? "bg-[#332924] text-[#E66B43]"
                : "text-[#D8D3CC] hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            {textContent.menu.summary}
          </Link>
        </nav>

        {/* Right: Monospace label (desktop) */}
        <div className="hidden lg:block font-mono text-[10px] tracking-[0.15em] text-[#8E8882] uppercase">
          {textContent.site.editionLabel}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={textContent.menu.toggleMenuAriaLabel}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center rounded-md p-2 text-[#D8D3CC] hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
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
            {textContent.menu.homepage}
          </Link>

          <div>
            <button
              type="button"
              aria-expanded={mobileAssignmentsOpen}
              onClick={() => setMobileAssignmentsOpen((prev) => !prev)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium ${
                isAssignmentsActive
                  ? "bg-[#332924] text-[#E66B43]"
                  : "text-[#D8D3CC] hover:bg-white/[0.06]"
              }`}
            >
              <span>{textContent.menu.assignments}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileAssignmentsOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileAssignmentsOpen && (
              <div className="mt-1 space-y-0.5 pl-3 border-l border-white/10 ml-3">
                {ASSIGNMENT_DROPDOWN_ITEMS.map((item) => (
                  <Link
                    key={item.id}
                    to={`/assignments/${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs text-[#D8D3CC] hover:bg-white/[0.06]"
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium text-[#F5F2EB]">{item.title}</span>
                      {item.streamNote && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E85322]/35 bg-[#E85322]/20 px-1.5 py-0.5 font-mono text-[9px] text-[#F38C6B] uppercase">
                          <ImageIcon className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>{item.streamNote}</span>
                        </span>
                      )}
                      <span className="text-[#8E8882]">· {item.category}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#7D7770]">
                      {item.youtubeId ? textContent.video.badge : item.number}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/summary"
            onClick={() => setMobileMenuOpen(false)}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
              isSummaryActive
                ? "bg-[#332924] text-[#E66B43]"
                : "text-[#D8D3CC] hover:bg-white/[0.06]"
            }`}
          >
            {textContent.menu.summary}
          </Link>

          <div className="pt-2 mt-2 border-t border-white/10 px-3 font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
            {textContent.site.editionLabel}
          </div>
        </div>
      )}
    </header>
  );
}

interface ProfileSidebarProps {
  onOpenSummary: () => void;
}

export function ProfileSidebar({ onOpenSummary }: ProfileSidebarProps) {
  return (
    <aside aria-label="About Alex Rivera" className="lg:sticky lg:top-20">
      <div className="rounded-xl bg-[#EFECE6] p-6 sm:p-7">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
          PROFILE NOTES
        </p>

        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#1A1715]">
          About me
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-[#5E5852]">
          I&apos;m Alex, an independent designer working across visual identity,
          digital products, and motion.
        </p>

        <div className="my-5 border-t border-[#DFDAD0]" />

        <dl className="space-y-4">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
              BASED IN
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[#1A1715]">
              Brooklyn, NY
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
              FOCUS
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[#1A1715]">
              Design &amp; art direction
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={onOpenSummary}
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C85A32] hover:text-[#A84420] transition-colors cursor-pointer"
        >
          <span>Read summary</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </aside>
  );
}

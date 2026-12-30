import { textContent } from "../constants";

export function Banner() {
  const { learningGoals, portfolioPurpose } = textContent.homepage;

  return (
    <div className="space-y-5">
      <section
        aria-label={textContent.homepage.bannerAriaLabel}
        className="relative overflow-hidden rounded-2xl px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-12 shadow-sm"
        style={{
          background:
            "linear-gradient(105deg, #21150F 0%, #4E2213 38%, #99391B 74%, #C54C23 100%)",
        }}
      >
        <div className="relative z-10 flex flex-col-reverse items-start justify-between gap-7 sm:flex-row sm:items-center sm:gap-8">
          {/* Left: Title & metadata */}
          <div className="max-w-xl">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#D88464] uppercase">
              {textContent.homepage.eyebrow}
            </p>

            <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {textContent.homepage.name}
            </h1>

            <div className="mt-2.5 space-y-1 font-serif text-lg font-light text-[#E9D7CD] sm:text-xl">
              {textContent.homepage.taglines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          {/* Right: Circular portrait */}
          <div className="shrink-0 self-center sm:self-auto">
            <div className="h-32 w-32 overflow-hidden rounded-full bg-[#8C361B] ring-[3px] ring-[#E89C7E]/65 shadow-xl sm:h-40 sm:w-40 lg:h-48 lg:w-48">
              <img
                src="/images/me.jpg"
                alt={textContent.homepage.portraitAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Learning goals & Portfolio purpose cards */}
      <section
        aria-label={`${learningGoals.heading} & ${portfolioPurpose.heading}`}
        className="grid grid-cols-1 gap-5 lg:grid-cols-12"
      >
        {/* Left card: Mục tiêu học tập */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E6E0D6] bg-[#FAF8F4] p-6 sm:p-8">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#9E4425] uppercase">
            {learningGoals.eyebrow}
          </p>
          <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[#1A1715]">
            {learningGoals.heading}
          </h2>

          <div className="mt-5 divide-y divide-[#E8E2D9] border-t border-[#E8E2D9]">
            {learningGoals.items.map((item) => (
              <div
                key={item.number}
                className="flex items-start gap-3.5 py-3.5 first:pt-4 last:pb-0"
              >
                <span className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded bg-[#EFE5DD] px-2 py-0.5 font-mono text-[10px] font-medium text-[#A84824]">
                  {item.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#1A1715]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-[#5E5852]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right card: Mục đích portfolio */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#E4D2C2] bg-[#F3E6DA] p-6 sm:p-8">
          <div>
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#9E4425] uppercase">
              {portfolioPurpose.eyebrow}
            </p>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[#1A1715]">
              {portfolioPurpose.heading}
            </h2>

            <p className="mt-5 text-lg sm:text-xl font-bold leading-snug text-[#9E4425]">
              {portfolioPurpose.highlight}
            </p>

            <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#5E5852]">
              {portfolioPurpose.description}
            </p>
          </div>

          <div className="mt-6 border-t border-[#E0CEBE] pt-4">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E4425] uppercase">
              {portfolioPurpose.courseLabel}
            </p>
            <p className="mt-1 text-xs sm:text-[13px] font-semibold text-[#1A1715]">
              {portfolioPurpose.courseName}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

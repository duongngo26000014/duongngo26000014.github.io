import { textContent } from "../constants";



export function Banner() {
  return (
    <section
      aria-label={textContent.homepage.bannerAriaLabel}
      className="relative overflow-hidden rounded-2xl px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-12 shadow-sm"
      style={{
        background: "linear-gradient(105deg, #21150F 0%, #4E2213 38%, #99391B 74%, #C54C23 100%)",
      }}
    >
      {/* Subtle decorative waveform pattern across background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-1/3 flex items-center justify-between gap-[6px] px-4 opacity-[0.12]"
      >

      </div>

      <div className="relative z-10 flex flex-col-reverse items-start justify-between gap-7 sm:flex-row sm:items-center sm:gap-8">
        {/* Left: Title & metadata */}
        <div className="max-w-xl">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#D88464] uppercase">
            {textContent.homepage.eyebrow}
          </p>

          <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            {textContent.homepage.name}
          </h1>

          <p className="mt-2.5 font-serif text-lg font-light text-[#E9D7CD] sm:text-xl">
            {textContent.homepage.taglines[0]}
          </p>
          <p className="mt-2.5 font-serif text-lg font-light text-[#E9D7CD] sm:text-xl">
            {textContent.homepage.taglines[1]}
          </p>

          {/* <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3.5 py-1.5 backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-[#E85322]" />
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#D9C8BE] uppercase">
            </span>
          </div> */}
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
  );
}

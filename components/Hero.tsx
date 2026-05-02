import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-warm-gradient pt-28 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-soft-radial" />
      <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-beige-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-40 h-80 w-80 rounded-full bg-beige-500/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-12 lg:grid-cols-12 lg:gap-6 lg:px-10 lg:pb-20">
        {/* Left: copy */}
        <div className="lg:col-span-7">
          <div className="space-y-2 text-ink-700 lg:text-base">
            <p className="text-sm leading-relaxed lg:text-[15px] animate-fade-in">
              ひとりで抱え込まなくて大丈夫。
            </p>
            <p className="text-sm leading-relaxed lg:text-[15px] animate-fade-in">
              あなたの気持ちに、
              <span className="brush-underline font-medium text-beige-700">
                そっと寄り添います。
              </span>
            </p>
          </div>

          <h1 className="mt-8 font-serif text-[2.6rem] font-semibold leading-[1.15] tracking-tight text-ink-900 sm:text-6xl lg:text-[5.2rem] lg:leading-[1.05] animate-fade-up">
            <span className="block">話すことで、</span>
            <span className="block">
              <span className="text-beige-500">心</span>が軽くなる。
            </span>
          </h1>

          <p className="mt-8 max-w-md text-sm leading-loose text-ink-700 lg:text-base animate-fade-up">
            私たちは、あなたの「つらい」「困った」に寄り添う
            <br className="hidden sm:inline" />
            悩み相談のパートナーです。
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <span
              className="font-serif text-sm text-beige-700 sm:text-base"
              style={{ writingMode: "vertical-rl" }}
            >
              ご相談は<br />こちらから
            </span>
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-full bg-beige-500/40 blur-xl" aria-hidden />
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-beige-500 to-beige-600 px-9 py-5 text-base font-medium text-white shadow-warm transition hover:from-beige-600 hover:to-beige-700 sm:text-lg"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3a8.38 8.38 0 0 1 8.5 8.5z" />
                </svg>
                <span>無料で相談してみる</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20 transition group-hover:translate-x-1">
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <p className="mt-5 ml-1 flex items-center gap-2 text-xs text-ink-500 sm:text-sm">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            プライバシーは厳守しますのでご安心ください
          </p>
        </div>

        {/* Right: portrait */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden lg:max-w-none">
            <div className="absolute inset-0 -left-10 -top-10 rounded-[40%_60%_55%_45%/55%_45%_60%_40%] bg-cream-100/80" aria-hidden />
            <Image
              src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=1200&q=80"
              alt="温かい光の中でくつろぐ女性"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="rounded-[28px] object-cover shadow-warm"
            />
          </div>
        </div>
      </div>

      {/* Wave divider into next section */}
      <div className="relative">
        <svg
          className="wave-divider -mb-px text-cream-50"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0,40 C240,90 480,0 720,30 C960,60 1200,80 1440,40 L1440,80 L0,80 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}

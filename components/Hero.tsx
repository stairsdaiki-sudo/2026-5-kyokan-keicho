import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      {/* Soft warm wash, no flashy gradients */}
      <div className="pointer-events-none absolute inset-0 bg-cream-100/60" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-8 pb-12 pt-16 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-20 lg:pt-24">
        {/* Left: copy (about 7/12 width to mirror the image) */}
        <div className="lg:col-span-7">
          <div className="space-y-2 text-ink-700">
            <p className="text-[15px] leading-relaxed">
              ひとりで抱え込まなくて大丈夫。
            </p>
            <p className="text-[15px] leading-relaxed">
              あなたの気持ちに、
              <span className="brush-underline text-beige-700">
                そっと寄り添います。
              </span>
            </p>
          </div>

          <h1 className="mt-10 font-serif font-medium leading-[1.18] tracking-tight text-ink-900 text-[2.6rem] sm:text-6xl lg:text-[5rem] lg:leading-[1.1]">
            <span className="block">話すことで、</span>
            <span className="block">
              <span className="text-beige-500">心</span>が軽くなる。
            </span>
          </h1>

          <p className="mt-10 max-w-md text-[15px] leading-loose text-ink-700">
            私たちは、あなたの「つらい」「困った」に寄り添う
            <br />
            悩み相談のパートナーです。
          </p>

          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <span
              className="font-serif text-[13px] text-beige-700"
              style={{ writingMode: "vertical-rl" }}
            >
              ご相談は<br />こちらから
            </span>
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-full bg-beige-400 px-9 py-5 text-base text-white transition hover:bg-beige-500"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3a8.38 8.38 0 0 1 8.5 8.5z" />
              </svg>
              <span>無料で相談してみる</span>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </a>
          </div>

          <p className="mt-5 ml-1 flex items-center gap-2 text-[12px] text-ink-500 sm:ml-[88px]">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            プライバシーは厳守しますのでご安心ください
          </p>
        </div>

        {/* Right: portrait (about 5/12 width) */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden lg:max-w-none">
            <Image
              src="/hero.jpg"
              alt="やわらかな光のなかで、マグカップを手にするひと"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Wave divider into next section */}
      <div className="relative">
        <svg
          className="wave-divider -mb-px text-cream-50"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0,35 C220,75 480,5 720,28 C960,52 1200,68 1440,32 L1440,70 L0,70 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}

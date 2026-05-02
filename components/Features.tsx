const features = [
  {
    title: "どんなお悩みでもOK",
    desc: "人間関係・仕事・家族・将来のことなど、どんな内容でもご相談いただけます。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "経験豊富な相談員が対応",
    desc: "専門知識を持つ相談員が、あなたの気持ちに寄り添います。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "プライバシー厳守",
    desc: "お名前やご相談内容が外部に伝わることはありません。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: "いつでも相談できる",
    desc: "オンライン・電話での相談に対応。あなたのペースでご利用いただけます。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
        <circle cx="12" cy="15" r="2.4" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section className="bg-cream-50 pb-20 pt-6 lg:pb-24 lg:pt-8">
      <div className="mx-auto max-w-6xl px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 lg:grid-cols-4 lg:gap-10">
          {features.map((f) => (
            <div key={f.title} className="text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-cream-200/80 text-beige-700">
                <span className="block h-6 w-6">{f.icon}</span>
              </div>
              <h3 className="mt-5 text-[14px] font-medium text-ink-900 sm:text-[15px]">
                {f.title}
              </h3>
              <p className="mx-auto mt-3 max-w-[16rem] text-[12px] leading-loose text-ink-600 sm:text-[13px]">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="flourish font-serif text-lg text-ink-800 sm:text-xl">
            あなたの気持ちを、
            <span className="text-beige-600">安心して話せる場所</span>
            があります。
          </p>
        </div>
      </div>
    </section>
  );
}

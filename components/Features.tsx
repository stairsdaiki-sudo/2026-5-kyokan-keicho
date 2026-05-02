const features = [
  {
    title: "どんなお悩みでもOK",
    desc: "人間関係・仕事・家族・将来のことなど、どんな内容でもご相談いただけます。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "経験豊富な相談員が対応",
    desc: "専門知識を持つ相談員が、あなたの気持ちに寄り添います。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: "いつでも相談できる",
    desc: "オンライン・電話での相談に対応。あなたのペースでご利用いただけます。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section className="bg-cream-50 pb-16 pt-4 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-4 lg:gap-12">
          {features.map((f) => (
            <div key={f.title} className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cream-200 text-beige-700 shadow-soft">
                <span className="block h-7 w-7">{f.icon}</span>
              </div>
              <h3 className="mt-5 text-sm font-semibold text-ink-900 sm:text-base">
                {f.title}
              </h3>
              <p className="mx-auto mt-3 max-w-[18rem] text-xs leading-relaxed text-ink-600 sm:text-[13px] sm:leading-loose">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="flourish font-serif text-xl text-ink-800 sm:text-2xl">
            あなたの気持ちを、
            <span className="text-beige-600">安心して話せる場所</span>
            があります。
          </p>
        </div>
      </div>
    </section>
  );
}

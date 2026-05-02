const services = [
  {
    tag: "TEXT",
    title: "メッセージ相談",
    price: "¥0",
    unit: "/初回",
    desc: "文字でじっくり整理しながら相談したい方へ。24時間いつでも送信OK、相談員が丁寧にお返事します。",
    points: ["24時間受付", "返信は最短当日中", "履歴を残せる"],
    accent: "from-beige-400 to-beige-500",
  },
  {
    tag: "VOICE",
    title: "電話相談",
    price: "¥3,300",
    unit: "/30分",
    desc: "声のトーンに込めた気持ちまで届けたい方へ。匿名でもご利用いただけます。",
    points: ["全国どこからでも", "完全匿名OK", "予約は最短60分後"],
    accent: "from-beige-500 to-beige-600",
    featured: true,
  },
  {
    tag: "VIDEO",
    title: "ビデオ相談",
    price: "¥5,500",
    unit: "/50分",
    desc: "対面に近い距離感で、表情を交えながらじっくり話したい方に。お気に入りの相談員を指名できます。",
    points: ["相談員指名可", "資料の共有も可能", "オンラインで完結"],
    accent: "from-beige-600 to-beige-700",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-cream-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] text-beige-700">SERVICES</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-ink-900 sm:text-4xl">
            あなたに合った話し方で、<br className="sm:hidden" />相談できます
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-loose text-ink-600 sm:text-base">
            気持ちの伝え方は、人それぞれ。3つの相談スタイルから、ご自身のペースに合ったものをお選びいただけます。
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-cream-200 bg-white/80 p-8 shadow-soft backdrop-blur transition hover:-translate-y-1 hover:shadow-warm ${
                s.featured ? "ring-2 ring-beige-500" : ""
              }`}
            >
              {s.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-beige-600 px-3 py-1 text-[10px] font-medium tracking-wider text-white">
                  人気No.1
                </span>
              )}
              <span
                className={`inline-block w-fit rounded-full bg-gradient-to-r ${s.accent} px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-white`}
              >
                {s.tag}
              </span>
              <h3 className="mt-5 font-serif text-2xl text-ink-900">{s.title}</h3>
              <p className="mt-3 text-sm leading-loose text-ink-600">{s.desc}</p>

              <div className="mt-6 flex items-end gap-1 text-ink-900">
                <span className="font-serif text-4xl">{s.price}</span>
                <span className="pb-1 text-sm text-ink-500">{s.unit}</span>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-cream-200 pt-6 text-sm text-ink-700">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-1 grid h-4 w-4 place-items-center rounded-full bg-beige-500 text-white">
                      <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    {p}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
                  s.featured
                    ? "bg-beige-600 text-white hover:bg-beige-700"
                    : "border border-beige-500 text-beige-700 hover:bg-beige-500 hover:text-white"
                }`}
              >
                このサービスで相談する
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

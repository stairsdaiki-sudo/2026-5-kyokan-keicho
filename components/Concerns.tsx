const concerns = [
  { label: "人間関係に疲れた", emoji: "🫧" },
  { label: "仕事に行きたくない", emoji: "🌧" },
  { label: "家族との関係", emoji: "🏡" },
  { label: "恋愛・パートナー", emoji: "💞" },
  { label: "将来が不安", emoji: "🌙" },
  { label: "夜眠れない", emoji: "🌃" },
  { label: "誰にも言えない秘密", emoji: "🤫" },
  { label: "なんとなくつらい", emoji: "🍃" },
];

export function Concerns() {
  return (
    <section className="bg-cream-100 py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] text-beige-700">CONCERNS</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-ink-900 sm:text-4xl">
            こんなお悩み、<br className="sm:hidden" />ありませんか？
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-loose text-ink-600 sm:text-base">
            「相談するほどでもないかな」と感じる小さな違和感も、大切なあなたの声。気持ちの大小に関わらず、安心してお話しください。
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {concerns.map((c) => (
            <div
              key={c.label}
              className="group flex items-center gap-3 rounded-2xl border border-cream-200 bg-white/80 px-5 py-4 shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:border-beige-400"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-cream-200 text-xl">
                {c.emoji}
              </span>
              <span className="text-sm font-medium text-ink-800">{c.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ink-600">
          上記以外のお悩みも、もちろんお気軽にどうぞ。
        </p>
      </div>
    </section>
  );
}

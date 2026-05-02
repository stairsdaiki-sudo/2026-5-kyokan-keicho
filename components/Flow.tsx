const steps = [
  {
    num: "01",
    title: "お申し込み",
    desc: "フォームから30秒でお申し込み。会員登録は不要、匿名でもご利用いただけます。",
  },
  {
    num: "02",
    title: "相談スタイルを選択",
    desc: "メッセージ・電話・ビデオから、お話ししやすい方法をお選びください。",
  },
  {
    num: "03",
    title: "相談員とマッチング",
    desc: "あなたの相談内容に合わせて、最適な相談員をご紹介。指名も可能です。",
  },
  {
    num: "04",
    title: "ゆっくりお話しください",
    desc: "急かしません、否定しません。あなたのペースで、安心してお話しください。",
  },
];

export function Flow() {
  return (
    <section id="flow" className="bg-cream-50 py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] text-beige-700">FLOW</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-ink-900 sm:text-4xl">
            ご利用の流れ
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-loose text-ink-600 sm:text-base">
            はじめての方も大丈夫。シンプルな4ステップで、すぐにお話しを始められます。
          </p>
        </div>

        <ol className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-beige-400 to-transparent lg:block"
            aria-hidden
          />
          {steps.map((s) => (
            <li key={s.num} className="relative text-center">
              <div className="relative z-10 mx-auto grid h-20 w-20 place-items-center rounded-full bg-white shadow-warm ring-1 ring-cream-200">
                <span className="font-serif text-xl text-beige-600">{s.num}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-ink-900">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-loose text-ink-600">
                {s.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

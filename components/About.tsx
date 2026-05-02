import Image from "next/image";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream-100 py-24">
      <div className="dotted-bg absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-beige-400/30" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-warm">
            <Image
              src="https://images.unsplash.com/photo-1499714608240-22fc6ad53fb2?auto=format&fit=crop&w=1200&q=80"
              alt="話を聞く相談員"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-white/90 p-5 shadow-warm backdrop-blur-md sm:block">
            <p className="text-3xl font-semibold text-beige-700">98<span className="text-base">%</span></p>
            <p className="text-xs text-ink-600">ご相談者満足度</p>
          </div>
        </div>

        <div>
          <p className="text-xs tracking-[0.4em] text-beige-700">ABOUT US</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-ink-900 sm:text-4xl">
            「話す」だけで、<br />
            心はゆっくりほどけていく。
          </h2>
          <div className="mt-7 space-y-5 text-sm leading-loose text-ink-700 sm:text-base">
            <p>
              「こころの声」は、誰にも言えない悩みを、
              <span className="text-beige-700">安心して打ち明けられる場所</span>
              として生まれました。
            </p>
            <p>
              私たちは答えを押し付けません。あなたの言葉に耳を傾け、気持ちを整理するお手伝いをします。
              小さなモヤモヤから、人生の大きな選択まで——
              どんなお話も、まずはやさしく受け止めます。
            </p>
            <p>
              話すことで、視界がほんの少し明るくなる。
              そんな時間を、私たちと一緒に過ごしませんか。
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-cream-300 pt-8">
            <Stat label="相談実績" value="12,000" suffix="件+" />
            <Stat label="認定相談員" value="48" suffix="名" />
            <Stat label="平均応答時間" value="3" suffix="分以内" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, label }: { value: string; suffix: string; label: string }) {
  return (
    <div className="text-center sm:text-left">
      <p className="font-serif text-2xl text-beige-700 sm:text-3xl">
        {value}
        <span className="ml-1 text-sm text-ink-700">{suffix}</span>
      </p>
      <p className="mt-1 text-xs text-ink-500">{label}</p>
    </div>
  );
}

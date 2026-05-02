const voices = [
  {
    name: "Mさん",
    age: "30代・女性",
    title: "誰にも言えなかった気持ちを、はじめて口に出せました",
    body:
      "職場の人間関係で限界を感じていたとき、夜中に思いきってメッセージしました。否定せず、ただ聴いてもらえたことで、ふっと肩の力が抜けたんです。",
  },
  {
    name: "Tさん",
    age: "40代・男性",
    title: "家族の前では言えない弱音を吐けました",
    body:
      "父親としてしっかりしなきゃと思うあまり、自分の気持ちに蓋をしていました。電話で話しているうちに、気づけば涙が出ていて——本当に救われました。",
  },
  {
    name: "Sさん",
    age: "20代・女性",
    title: "なんとなく不安、にも寄り添ってくれた",
    body:
      "「相談するほどのことじゃないかも」と迷っていましたが、相談員さんが小さなモヤモヤも丁寧に聴いてくださって。今は自分の気持ちに正直になれています。",
  },
];

export function Voices() {
  return (
    <section id="voice" className="relative bg-cream-100 py-24">
      <div className="dotted-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] text-beige-700">VOICE</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-ink-900 sm:text-4xl">
            お客様の声
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-loose text-ink-600 sm:text-base">
            実際にご相談いただいた方からの、ありがとうの声です。
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {voices.map((v) => (
            <figure
              key={v.name}
              className="relative flex flex-col rounded-3xl bg-white/85 p-8 shadow-soft backdrop-blur"
            >
              <span className="absolute right-6 top-4 font-serif text-7xl leading-none text-beige-300">
                ”
              </span>
              <h3 className="font-serif text-lg leading-snug text-ink-900">
                {v.title}
              </h3>
              <blockquote className="mt-5 text-sm leading-loose text-ink-700">
                {v.body}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-cream-200 pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-cream-200 font-serif text-beige-700">
                  {v.name.charAt(0)}
                </span>
                <span className="text-sm">
                  <span className="font-medium text-ink-900">{v.name}</span>
                  <span className="ml-2 text-ink-500">{v.age}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

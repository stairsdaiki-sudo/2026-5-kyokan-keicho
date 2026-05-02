import Image from "next/image";

const counselors = [
  {
    name: "桐生 美咲",
    role: "公認心理師 / キャリアコンサルタント",
    desc: "「焦らず、ゆっくり言葉にしていきましょう」 仕事や対人関係のご相談を多く担当。",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "森下 朝子",
    role: "臨床心理士 / 家族療法カウンセラー",
    desc: "「あなたの気持ち、否定せずに受け止めます」 家族・パートナー関係のご相談が得意。",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "高梨 理恵",
    role: "メンタルケア専門員 / 看護師",
    desc: "「眠れない夜、不安な気持ちにそっと寄り添います」 心身のセルフケアもサポート。",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80",
  },
];

export function Counselors() {
  return (
    <section className="bg-cream-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] text-beige-700">COUNSELORS</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-ink-900 sm:text-4xl">
            あなたを待っている、相談員たち
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-loose text-ink-600 sm:text-base">
            国家資格や専門研修を修了した、信頼できる相談員のみが在籍しています。
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {counselors.map((c) => (
            <article
              key={c.name}
              className="overflow-hidden rounded-3xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-warm"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={c.img}
                  alt={`相談員 ${c.name}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-900/60 to-transparent" />
              </div>
              <div className="p-7">
                <h3 className="font-serif text-xl text-ink-900">{c.name}</h3>
                <p className="mt-1 text-xs text-beige-700">{c.role}</p>
                <p className="mt-4 text-sm leading-loose text-ink-600">{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

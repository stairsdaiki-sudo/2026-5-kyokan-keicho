"use client";

import { useState } from "react";

const faqs = [
  {
    q: "本当に匿名で相談できますか？",
    a: "はい。お名前や連絡先を伏せたままでもご利用いただけます。ニックネームでのご相談も大歓迎です。",
  },
  {
    q: "料金はどのくらいかかりますか？",
    a: "メッセージ相談は初回無料、電話相談は30分3,300円、ビデオ相談は50分5,500円から。明朗会計で、追加料金は一切いただきません。",
  },
  {
    q: "夜間や土日でも相談できますか？",
    a: "メッセージ相談は24時間365日ご利用可能です。電話・ビデオ相談は朝7時〜深夜25時まで対応しています。",
  },
  {
    q: "相談員を選ぶことはできますか？",
    a: "はい。プロフィールをご覧いただき、お気に入りの相談員を指名できます。何度でも変更可能です。",
  },
  {
    q: "病院に行くほどではないけれど、相談しても良いですか？",
    a: "もちろんです。むしろ「ちょっとした気持ちのもやもや」を早めに話すことが、心の健やかさを保つ第一歩です。お気軽にどうぞ。",
  },
  {
    q: "支払い方法を教えてください",
    a: "クレジットカード、PayPay、コンビニ決済、銀行振込に対応しています。",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-cream-100 py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] text-beige-700">FAQ</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-ink-900 sm:text-4xl">
            よくある質問
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-2xl border border-cream-200 bg-white/80 shadow-soft backdrop-blur"
              >
                <button
                  className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="flex items-start gap-3">
                    <span className="font-serif text-xl text-beige-600">Q</span>
                    <span className="pt-1 text-sm font-medium text-ink-900 sm:text-base">
                      {f.q}
                    </span>
                  </span>
                  <span
                    className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cream-200 text-ink-700 transition ${
                      isOpen ? "rotate-45 bg-beige-500 text-white" : ""
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex items-start gap-3 px-6 pb-6 text-sm leading-loose text-ink-700">
                      <span className="font-serif text-xl text-beige-500">A</span>
                      <p className="pt-1">{f.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

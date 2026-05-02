"use client";

import { useState } from "react";

export function Cta() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-beige-500 via-beige-600 to-beige-700" aria-hidden />
      <div className="dotted-bg absolute inset-0 opacity-30 mix-blend-overlay" aria-hidden />
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div className="text-cream-50">
          <p className="text-xs tracking-[0.4em] text-cream-200">CONTACT</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug sm:text-5xl">
            まずは、ひとこと。<br />
            それだけで大丈夫です。
          </h2>
          <p className="mt-6 max-w-md text-sm leading-loose text-cream-100/90 sm:text-base">
            無料相談は30秒でお申し込み完了。お話しできる準備が整い次第、相談員からご連絡いたします。
          </p>
          <ul className="mt-8 space-y-3 text-sm text-cream-100">
            {["初回ご相談は完全無料", "登録不要・匿名でOK", "メッセージは24時間受付"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white/95 p-8 shadow-warm backdrop-blur-md sm:p-10">
          {submitted ? (
            <div className="py-16 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cream-200 text-beige-700">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </div>
              <h3 className="mt-5 font-serif text-2xl text-ink-900">
                ありがとうございます
              </h3>
              <p className="mt-3 text-sm leading-loose text-ink-600">
                ご相談を受け付けました。<br />
                3営業日以内に、相談員よりご連絡いたします。
              </p>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div>
                <label className="text-xs font-medium text-ink-700">
                  ニックネーム（匿名OK）
                </label>
                <input
                  required
                  className="mt-2 w-full rounded-xl border border-cream-300 bg-cream-50/60 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 focus:border-beige-500 focus:outline-none"
                  placeholder="例：はる"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-ink-700">
                  ご連絡方法
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {["メール", "電話", "どちらでも"].map((m, i) => (
                    <label
                      key={m}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-cream-300 bg-cream-50/60 px-3 py-3 text-xs text-ink-700 transition has-[:checked]:border-beige-500 has-[:checked]:bg-beige-500 has-[:checked]:text-white"
                    >
                      <input
                        type="radio"
                        name="contact"
                        defaultChecked={i === 0}
                        className="sr-only"
                      />
                      {m}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-ink-700">
                  メールアドレス
                </label>
                <input
                  type="email"
                  required
                  className="mt-2 w-full rounded-xl border border-cream-300 bg-cream-50/60 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 focus:border-beige-500 focus:outline-none"
                  placeholder="example@kokoro.jp"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-ink-700">
                  ご相談内容（任意）
                </label>
                <textarea
                  rows={4}
                  className="mt-2 w-full resize-none rounded-xl border border-cream-300 bg-cream-50/60 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 focus:border-beige-500 focus:outline-none"
                  placeholder="気持ちを言葉にできる範囲で大丈夫です"
                />
              </div>
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-beige-500 to-beige-700 px-6 py-4 text-base font-medium text-white shadow-warm transition hover:from-beige-600 hover:to-beige-700"
              >
                無料で相談を申し込む
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
              <p className="text-center text-[11px] text-ink-500">
                送信内容はSSLで暗号化され、第三者に共有されることはありません。
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

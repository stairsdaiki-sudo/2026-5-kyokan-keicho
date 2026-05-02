"use client";

import { useEffect, useState } from "react";

const navItems = [
  { href: "#about", label: "私たちについて" },
  { href: "#services", label: "サービス" },
  { href: "#flow", label: "ご利用の流れ" },
  { href: "#voice", label: "お客様の声" },
  { href: "#faq", label: "よくある質問" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/85 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-beige-500/90 text-white shadow-soft">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </span>
          <div className="leading-tight">
            <p className="font-serif text-lg font-semibold text-ink-900">
              こころの声
            </p>
            <p className="text-[10px] tracking-[0.2em] text-ink-500">
              KOKORO NO KOE
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-700 transition hover:text-beige-700"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-beige-600 px-5 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-beige-700"
          >
            無料で相談する
          </a>
        </nav>

        <button
          aria-label="メニューを開く"
          className="grid h-10 w-10 place-items-center rounded-full bg-cream-100 text-ink-800 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-cream-200 bg-cream-50/95 px-6 py-4 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-ink-700 hover:bg-cream-100"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-full bg-beige-600 px-5 py-3 text-center font-medium text-white"
              >
                無料で相談する
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

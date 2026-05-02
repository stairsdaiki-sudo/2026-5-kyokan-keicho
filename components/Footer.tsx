export function Footer() {
  return (
    <footer className="bg-ink-900 text-cream-100">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-beige-500 text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </span>
            <div>
              <p className="font-serif text-lg">こころの声</p>
              <p className="text-[10px] tracking-[0.2em] text-cream-200/70">
                KOKORO NO KOE
              </p>
            </div>
          </div>
          <p className="mt-5 text-xs leading-loose text-cream-100/70">
            あなたの「つらい」「困った」に寄り添う、オンライン悩み相談サービス。
          </p>
        </div>

        <FooterCol
          title="サービス"
          items={["メッセージ相談", "電話相談", "ビデオ相談", "法人プラン"]}
        />
        <FooterCol
          title="サポート"
          items={["はじめての方へ", "よくある質問", "料金について", "プライバシーポリシー"]}
        />
        <div>
          <p className="text-sm font-medium text-cream-50">お問い合わせ</p>
          <div className="mt-4 space-y-3 text-xs text-cream-100/80">
            <p>営業時間：年中無休 7:00 - 25:00</p>
            <p>メール：support@kokoro-no-koe.example</p>
            <p>※ 緊急時は専門医療機関へご相談ください</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-[11px] text-cream-100/60 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Kokoro no Koe. All rights reserved.</p>
          <p>本サイトは医療行為ではありません。緊急時は119 / 110、いのちの電話 0120-783-556 へ。</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-medium text-cream-50">{title}</p>
      <ul className="mt-4 space-y-2.5 text-xs text-cream-100/80">
        {items.map((i) => (
          <li key={i}>
            <a href="#" className="transition hover:text-beige-400">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

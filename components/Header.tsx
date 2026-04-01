import Link from "next/link";

type HeaderProps = {
  title?: string;
  subtitle?: string;
};

export function Header({ title = "Istikhara Simple", subtitle }: HeaderProps) {
  return (
    <header className="fade-in mb-6 space-y-4 text-center">
      <p className="font-amiri text-2xl text-gold">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-gold/80">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span className="text-gold/40">•</span>
          <Link href="/history" className="hover:text-gold">
            History
          </Link>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-cream">{title}</h1>
        {subtitle ? <p className="mx-auto max-w-sm text-sm leading-6 text-cream/80">{subtitle}</p> : null}
      </div>
      <p className="mx-auto max-w-sm text-xs leading-5 text-cream/65">
        Your questions stay on your device. This tool supports reflection and does not replace the spiritual act of
        Istikhara itself.
      </p>
    </header>
  );
}

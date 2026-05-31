import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function TopBar({
  title,
  eyebrow,
  back,
  right,
}: {
  title?: string;
  eyebrow?: string;
  back?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 bg-[var(--bg)]/85 backdrop-blur-xl safe-top border-b border-[var(--border)]/60">
      <div className="h-14 px-5 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          {back ? (
            <Link
              href={back}
              className="-ml-2 size-9 rounded-full flex items-center justify-center hover:bg-black/5 transition"
              aria-label="Back"
            >
              <ArrowLeft className="size-5" strokeWidth={1.8} />
            </Link>
          ) : null}
          <div className="flex flex-col min-w-0">
            {eyebrow ? (
              <span className="label text-[var(--text-muted)] leading-tight">{eyebrow}</span>
            ) : null}
            {title ? (
              <h1 className="font-display text-[19px] leading-tight tracking-tight truncate">{title}</h1>
            ) : null}
          </div>
        </div>
        {right ? <div className="flex items-center gap-2">{right}</div> : null}
      </div>
    </header>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function TopBar({
  title,
  back,
  right,
}: {
  title?: string;
  back?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 bg-[var(--bg)]/85 backdrop-blur safe-top">
      <div className="h-12 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          {back ? (
            <Link
              href={back}
              className="-ml-2 size-9 rounded-full flex items-center justify-center hover:bg-black/5 transition"
              aria-label="Back"
            >
              <ArrowLeft className="size-5" strokeWidth={2} />
            </Link>
          ) : null}
          {title ? (
            <h1 className="text-base font-semibold tracking-tight truncate">{title}</h1>
          ) : null}
        </div>
        {right ? <div className="flex items-center gap-2">{right}</div> : null}
      </div>
    </header>
  );
}

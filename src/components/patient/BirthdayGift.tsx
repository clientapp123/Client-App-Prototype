"use client";

import { useState } from "react";
import { Gift, Sparkles } from "lucide-react";

/**
 * Birthday gift mechanic — tap to unwrap reveals a bonus cash reward.
 * Signed-in only; the parent gates on a real client + birthday window.
 */
export function BirthdayGift({
  name,
  cashName,
  brandColor,
  bonus = 50,
}: {
  name: string;
  cashName: string;
  brandColor: string;
  bonus?: number;
}) {
  const [opened, setOpened] = useState(false);

  return (
    <button
      onClick={() => setOpened(true)}
      disabled={opened}
      className="w-full text-left rounded-[22px] p-5 border active:scale-[0.99] transition relative overflow-hidden shadow-[var(--shadow-card)]"
      style={{
        background: opened
          ? `linear-gradient(135deg, ${brandColor} 0%, ${brandColor}D8 100%)`
          : "var(--surface)",
        borderColor: opened ? "transparent" : "var(--border)",
        color: opened ? "#fff" : "var(--text)",
      }}
    >
      {opened ? (
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{ background: "radial-gradient(circle at 90% 10%, white, transparent 60%)" }}
        />
      ) : null}
      <div className="relative flex items-center gap-4">
        <div
          className="size-[72px] rounded-2xl flex items-center justify-center shrink-0 transition"
          style={{
            background: opened ? "rgba(255,255,255,0.18)" : "var(--blush)",
            color: opened ? "#fff" : brandColor,
          }}
        >
          {opened ? (
            <Sparkles className="size-8" strokeWidth={1.7} />
          ) : (
            <Gift className="size-8" strokeWidth={1.7} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          {opened ? (
            <>
              <p className="text-[16px] font-semibold leading-snug tracking-tight">
                🎉 {bonus} bonus {cashName}!
              </p>
              <p className="text-[12.5px] opacity-90 leading-relaxed mt-1">
                Added to your balance. Happy birthday, {name} — enjoy it on us.
              </p>
            </>
          ) : (
            <>
              <p className="text-[15px] font-semibold leading-snug tracking-tight">
                {name}, happy birthday!
              </p>
              <p className="text-[12.5px] text-[var(--text-muted)] leading-relaxed mt-1">
                We saved you a little something.
              </p>
              <span
                className="inline-flex items-center gap-1 mt-3 px-3.5 h-7 rounded-full text-[11px] font-bold tracking-tight text-white"
                style={{ background: brandColor }}
              >
                Tap to unwrap
              </span>
            </>
          )}
        </div>
      </div>
    </button>
  );
}

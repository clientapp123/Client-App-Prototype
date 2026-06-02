"use client";

import { useEffect, useRef, useState } from "react";
import { Gift, Sparkles, Volume2, Pause } from "lucide-react";

/**
 * Birthday gift mechanic — tap to unwrap reveals a bonus cash reward AND
 * plays a personalised birthday voice message.
 *
 * Voice strategy:
 *  - If `voiceNoteUrl` is provided (a real recorded clip uploaded by the
 *    clinic, e.g. /audio/birthday-pearlmedispa.mp3), that plays.
 *  - Otherwise we fall back to the browser SpeechSynthesis API, which speaks
 *    a message personalised with the patient's name — no audio hosting needed.
 *
 * Signed-in only; the parent gates on a real client + birthday window.
 */
export function BirthdayGift({
  name,
  cashName,
  brandColor,
  clinicName,
  voiceNoteUrl,
  bonus = 50,
}: {
  name: string;
  cashName: string;
  brandColor: string;
  clinicName: string;
  voiceNoteUrl?: string;
  bonus?: number;
}) {
  const [opened, setOpened] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const message = `Happy birthday, ${name}! It's everyone at ${clinicName}. We've popped a little gift into your account to celebrate you. We can't wait to see you soon. Have the most wonderful day.`;

  function stopAll() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setSpeaking(false);
  }

  function playMessage() {
    if (speaking) {
      stopAll();
      return;
    }

    // Prefer a real recorded clip if the clinic supplied one.
    if (voiceNoteUrl) {
      const audio = audioRef.current ?? new Audio(voiceNoteUrl);
      audioRef.current = audio;
      audio.onended = () => setSpeaking(false);
      audio.play().then(() => setSpeaking(true)).catch(() => speakFallback());
      return;
    }
    speakFallback();
  }

  function speakFallback() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(message);
    u.rate = 0.96;
    u.pitch = 1.05;
    // Prefer a warm English female voice when available.
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en/i.test(v.lang) && /(female|samantha|karen|moira|tessa|fiona|serena)/i.test(v.name)) ??
      voices.find((v) => /en-AU/i.test(v.lang)) ??
      voices.find((v) => /en/i.test(v.lang));
    if (preferred) u.voice = preferred;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  }

  // Auto-play the message the moment the gift is unwrapped (the unwrap tap is a
  // user gesture, so autoplay/speech is permitted by browsers).
  function unwrap() {
    setOpened(true);
    // small delay so the reveal animation starts first
    setTimeout(() => playMessage(), 350);
  }

  useEffect(() => {
    // Warm up the voice list on mount (some browsers load voices async).
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
    return () => stopAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="w-full rounded-[22px] p-5 border relative overflow-hidden shadow-[var(--shadow-card)] transition"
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

      <button
        onClick={opened ? undefined : unwrap}
        disabled={opened}
        className="w-full text-left active:scale-[0.99] transition disabled:active:scale-100"
      >
        <div className="relative flex items-center gap-4">
          <div
            className="size-[72px] rounded-2xl flex items-center justify-center shrink-0 transition"
            style={{
              background: opened ? "rgba(255,255,255,0.18)" : "var(--blush)",
              color: opened ? "#fff" : brandColor,
            }}
          >
            {opened ? <Sparkles className="size-8" strokeWidth={1.7} /> : <Gift className="size-8" strokeWidth={1.7} />}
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
                  We saved you a little something — and a message.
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

      {/* Voice message control — appears once unwrapped */}
      {opened ? (
        <button
          onClick={playMessage}
          className="relative mt-4 w-full h-11 rounded-full flex items-center justify-center gap-2 text-[13px] font-semibold tracking-tight transition active:scale-[0.98]"
          style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}
        >
          {speaking ? (
            <>
              <Pause className="size-4" strokeWidth={2} /> Pause message
              <span className="ml-1 flex items-end gap-[2px] h-3">
                <i className="w-[2px] h-2 bg-white/90 rounded-full animate-pulse" />
                <i className="w-[2px] h-3 bg-white/90 rounded-full animate-pulse [animation-delay:120ms]" />
                <i className="w-[2px] h-1.5 bg-white/90 rounded-full animate-pulse [animation-delay:240ms]" />
              </span>
            </>
          ) : (
            <>
              <Volume2 className="size-4" strokeWidth={2} /> Play birthday message
            </>
          )}
        </button>
      ) : null}
    </div>
  );
}

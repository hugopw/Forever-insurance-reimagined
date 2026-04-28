import clsx from "clsx";
import { Camera, Phone } from "lucide-react";

export function TextBubble({
  side,
  text,
  time = "now",
}: {
  side: "in" | "out";
  text: string;
  time?: string;
}) {
  const isOut = side === "out";
  return (
    <div className={clsx("flex animate-bubble", isOut ? "justify-end" : "justify-start")}>
      <div
        className={clsx(
          "relative max-w-[78%] rounded-2xl px-3 py-2 text-[14.5px] leading-snug whitespace-pre-line shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]",
          isOut
            ? "bg-wa-outgoing text-white rounded-br-md"
            : "bg-wa-incoming text-wa-incoming-text rounded-bl-md"
        )}
      >
        {text}
        <span
          className={clsx(
            "block text-[10px] mt-1 text-right",
            isOut ? "text-white/70" : "text-wa-meta"
          )}
        >
          {time}
          {isOut && " ✓✓"}
        </span>
      </div>
    </div>
  );
}

export function TypingBubble({ side }: { side: "in" | "out" }) {
  const isOut = side === "out";
  return (
    <div className={clsx("flex", isOut ? "justify-end" : "justify-start")}>
      <div
        className={clsx(
          "rounded-2xl px-3 py-2.5 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]",
          isOut ? "bg-wa-outgoing rounded-br-md" : "bg-wa-incoming rounded-bl-md"
        )}
      >
        <span className="dot-typing inline-flex items-end">
          <span />
          <span />
          <span />
        </span>
      </div>
    </div>
  );
}

export function ImageBubble({
  side,
  alt,
  gradient,
  caption,
  tag,
  time = "now",
}: {
  side: "in" | "out";
  alt: string;
  gradient: string;
  caption?: string;
  tag?: string;
  time?: string;
}) {
  const isOut = side === "out";
  return (
    <div className={clsx("flex animate-bubble", isOut ? "justify-end" : "justify-start")}>
      <div
        className={clsx(
          "rounded-2xl overflow-hidden p-1 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]",
          "max-w-[78%] w-[260px]",
          isOut ? "bg-wa-outgoing rounded-br-md" : "bg-wa-incoming rounded-bl-md"
        )}
      >
        <div
          role="img"
          aria-label={alt}
          className="relative h-44 w-full rounded-xl flex items-end p-3"
          style={{ background: gradient }}
        >
          {tag && (
            <span className="rounded-md bg-black/45 backdrop-blur-sm px-2 py-1 text-[11px] font-medium text-white">
              {tag}
            </span>
          )}
          <Camera className="absolute top-3 right-3 h-4 w-4 text-white/70" />
        </div>
        {caption && (
          <p
            className={clsx(
              "px-2 pt-1.5 pb-1 text-xs italic",
              isOut ? "text-white/85" : "text-ink-soft"
            )}
          >
            {caption}
          </p>
        )}
        <p
          className={clsx(
            "px-2 pb-1 text-[10px] text-right",
            isOut ? "text-white/70" : "text-wa-meta"
          )}
        >
          {time}
          {isOut && " ✓✓"}
        </p>
      </div>
    </div>
  );
}

export function SystemBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-center my-1 animate-bubble">
      <div className="rounded-md bg-wa-meta/15 px-3 py-1 text-[11px] font-medium text-wa-meta border border-wa-meta/15 max-w-[80%] text-center">
        {text}
      </div>
    </div>
  );
}

export function VoiceCallCard({
  active,
  caption,
}: {
  active: boolean;
  caption?: string;
}) {
  return (
    <div className="flex justify-center my-1 animate-bubble">
      <div className="w-[80%] rounded-2xl px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.10)]" style={{ background: "var(--color-wa-header)" }}>
        <div className="flex items-center gap-3 text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
            <Phone className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold leading-tight">
              {active ? "Forever calling…" : "Call ended"}
            </p>
            <p className="text-[11px] text-white/75 leading-tight">
              {active ? "Voice ID + fraud check" : "28s, verified ✓"}
            </p>
          </div>
          {active && (
            <div className="flex items-center" aria-hidden>
              <span className="voice-bar" style={{ animationDelay: "0s" }} />
              <span className="voice-bar" style={{ animationDelay: "0.15s" }} />
              <span className="voice-bar" style={{ animationDelay: "0.3s" }} />
              <span className="voice-bar" style={{ animationDelay: "0.45s" }} />
              <span className="voice-bar" style={{ animationDelay: "0.6s" }} />
            </div>
          )}
        </div>
        {caption && <p className="text-[10px] text-white/70 mt-2 leading-tight">{caption}</p>}
      </div>
    </div>
  );
}

export function CtaBubble({
  text,
  primary,
  secondary,
}: {
  text: string;
  primary: string;
  secondary?: string;
}) {
  return (
    <div className="flex justify-start animate-bubble">
      <div className="w-[78%] rounded-2xl bg-wa-incoming p-3 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] rounded-bl-md">
        <p className="text-[13px] text-ink leading-snug">{text}</p>
        <div className="mt-2 grid gap-1.5">
          <button className="rounded-lg bg-wa-outgoing text-white text-sm font-semibold py-2 hover:opacity-90 transition">
            {primary}
          </button>
          {secondary && (
            <button className="rounded-lg bg-wa-meta/15 text-ink-soft text-sm font-medium py-2 hover:bg-wa-meta/25 transition">
              {secondary}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

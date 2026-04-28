"use client";

import { useState } from "react";
import clsx from "clsx";
import { ChevronRight, RotateCcw, Play, Pause } from "lucide-react";
import SCRIPTS from "@/lib/demo-scripts";
import { PhoneFrame } from "./PhoneFrame";
import { WhatsAppHeader } from "./WhatsAppHeader";
import { ChatScript } from "./ChatScript";
import { Eyebrow } from "./Eyebrow";

export function DemoController() {
  const [actIndex, setActIndex] = useState(0);
  const [resetKey, setResetKey] = useState(`${0}-${Date.now()}`);
  const [completed, setCompleted] = useState(false);

  const act = SCRIPTS[actIndex];
  const isLast = actIndex === SCRIPTS.length - 1;

  const switchAct = (idx: number) => {
    if (idx === actIndex) return;
    setActIndex(idx);
    setCompleted(false);
    setResetKey(`${idx}-${Date.now()}`);
  };

  const replay = () => {
    setCompleted(false);
    setResetKey(`${actIndex}-${Date.now()}`);
  };

  const next = () => {
    if (isLast) return;
    switchAct(actIndex + 1);
  };

  return (
    <div className="container-page">
      {/* Act tab strip */}
      <div className="flex gap-2 overflow-x-auto pb-3 -mx-2 px-2">
        {SCRIPTS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => switchAct(i)}
            className={clsx(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition flex items-center gap-2",
              i === actIndex
                ? "bg-clay text-white border-clay shadow-sm"
                : "bg-white text-ink border-ink/15 hover:border-ink/30"
            )}
          >
            <span
              className={clsx(
                "flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold",
                i === actIndex ? "bg-white/25 text-white" : "bg-clay-light text-clay-dark"
              )}
            >
              {s.number}
            </span>
            {s.title}
          </button>
        ))}
      </div>

      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-14 mt-6 items-start">
        {/* Left, narration */}
        <div className="md:sticky md:top-24 max-w-xl">
          <Eyebrow>Act {act.number} of {SCRIPTS.length}</Eyebrow>
          <h2 className="display-md mt-3">{act.title}</h2>
          <p className="body-lg mt-4 text-ink-soft">{act.blurb}</p>

          {/* Step legend by act */}
          <ActLegend actId={act.id} />

          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={replay} className="btn-ghost">
              <RotateCcw className="h-4 w-4" /> Replay this act
            </button>
            {!isLast && (
              <button onClick={next} className="btn-primary">
                Next act <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Closing insight */}
          <div className="mt-8 rounded-2xl border border-clay/20 bg-clay-light/50 p-5">
            <p className="eyebrow">Why this matters</p>
            <p className="body-soft mt-2 text-ink">
              {act.closing}
            </p>
          </div>
        </div>

        {/* Right, phone */}
        <div className="mx-auto">
          <PhoneFrame>
            <WhatsAppHeader
              name={act.contact.name}
              subtitle={act.contact.subtitle}
              avatarBg={act.contact.avatarBg}
              avatarLetter={act.contact.avatarLetter}
            />
            <ChatScript
              key={resetKey}
              steps={act.steps}
              resetKey={resetKey}
              onComplete={() => setCompleted(true)}
            />
            {/* Pseudo input bar */}
            <div className="border-t border-ink/8 bg-[#F0F0F0] px-3 py-2 flex items-center gap-2">
              <span className="flex-1 rounded-full bg-white border border-ink/10 px-3 py-2 text-sm text-ink-soft">
                Message
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-wa-outgoing text-white">
                <Play className="h-4 w-4" />
              </span>
            </div>
          </PhoneFrame>

          {completed && !isLast && (
            <div className="mt-4 text-center">
              <button onClick={next} className="btn-primary">
                Continue to act {actIndex + 2} <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
          {completed && isLast && (
            <div className="mt-4 text-center">
              <button onClick={() => switchAct(0)} className="btn-ghost">
                <RotateCcw className="h-4 w-4" /> Watch from the start
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ActLegend({ actId }: { actId: "share" | "signup" | "claim" | "delight" }) {
  const items: Record<typeof actId, { label: string; body: string }[]> = {
    share: [
      { label: "Channel", body: "WhatsApp groups & 1:1, parent-to-parent" },
      { label: "CAC", body: "£20 PTA contribution. No comparison sites, no Google Ads" },
      { label: "Trigger", body: "Renewal time + a great experience to share" },
    ],
    signup: [
      { label: "Time", body: "Under 2 minutes from first message to live cover" },
      { label: "Forms", body: "Zero. One photo, four short questions" },
      { label: "Output", body: "Full contents catalog with values & locations" },
    ],
    claim: [
      { label: "FNOL", body: "Photo + 2 questions, recognised against catalog" },
      { label: "Fraud check", body: "30s voice call · cleared in 28s" },
      { label: "Resolution", body: "Cash + replacement booked in under 4 mins" },
    ],
    delight: [
      { label: "Net promoter", body: "Customer is the channel" },
      { label: "Flywheel", body: "New PTA → leaderboard → more sign-ups" },
      { label: "Loyalty", body: "Switching means losing your school's funding" },
    ],
  };
  return (
    <ul className="mt-6 space-y-2">
      {items[actId].map((it) => (
        <li
          key={it.label}
          className="flex items-start gap-3 rounded-xl border border-ink/8 bg-white px-4 py-3"
        >
          <span className="mt-0.5 inline-flex shrink-0 rounded-md bg-sage-light text-sage px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]">
            {it.label}
          </span>
          <span className="text-sm text-ink">{it.body}</span>
        </li>
      ))}
    </ul>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { ChatStep } from "@/lib/demo-scripts";
import { CtaBubble, ImageBubble, SystemBubble, TextBubble, TypingBubble, VoiceCallCard } from "./ChatBubble";

interface ChatScriptProps {
  steps: ChatStep[];
  resetKey: string;
  onComplete?: () => void;
}

interface RenderedItem {
  id: string;
  step: ChatStep;
  voiceActive?: boolean;
}

export function ChatScript({ steps, resetKey, onComplete }: ChatScriptProps) {
  const [items, setItems] = useState<RenderedItem[]>([]);
  const [typing, setTyping] = useState<"in" | "out" | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef(false);

  useEffect(() => {
    cancelRef.current = false;
    setItems([]);
    setTyping(null);

    let cancelled = false;
    let counter = 0;
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const t = setTimeout(() => resolve(), ms);
        // store nothing; cancellation handled by closure flag
        return t;
      });

    async function play() {
      for (const step of steps) {
        if (cancelled) return;

        switch (step.kind) {
          case "in_typing":
            setTyping("in");
            await sleep(step.durationMs);
            if (cancelled) return;
            setTyping(null);
            break;
          case "out_typing":
            setTyping("out");
            await sleep(step.durationMs);
            if (cancelled) return;
            setTyping(null);
            break;
          case "in_text":
          case "out_text": {
            const delay = step.delay ?? 320;
            await sleep(delay);
            if (cancelled) return;
            counter += 1;
            setItems((prev) => [...prev, { id: `s-${counter}`, step }]);
            break;
          }
          case "image": {
            const delay = step.delay ?? 600;
            await sleep(delay);
            if (cancelled) return;
            counter += 1;
            setItems((prev) => [...prev, { id: `s-${counter}`, step }]);
            break;
          }
          case "system": {
            const delay = step.delay ?? 600;
            await sleep(delay);
            if (cancelled) return;
            counter += 1;
            setItems((prev) => [...prev, { id: `s-${counter}`, step }]);
            break;
          }
          case "cta": {
            const delay = step.delay ?? 600;
            await sleep(delay);
            if (cancelled) return;
            counter += 1;
            setItems((prev) => [...prev, { id: `s-${counter}`, step }]);
            break;
          }
          case "voice_call": {
            const id = `s-${++counter}`;
            setItems((prev) => [...prev, { id, step, voiceActive: true }]);
            await sleep(step.durationMs);
            if (cancelled) return;
            setItems((prev) =>
              prev.map((it) => (it.id === id ? { ...it, voiceActive: false } : it))
            );
            await sleep(800);
            break;
          }
        }
      }
      if (!cancelled) onComplete?.();
    }

    void play();

    return () => {
      cancelled = true;
    };
    // resetKey controls full restart
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  // Auto-scroll on each item or typing change
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [items, typing]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto px-3 py-3 space-y-2"
      style={{ scrollbarWidth: "none" }}
    >
      <style>{`div::-webkit-scrollbar{display:none}`}</style>
      {items.map(({ id, step, voiceActive }) => {
        switch (step.kind) {
          case "in_text":
            return <TextBubble key={id} side="in" text={step.text} />;
          case "out_text":
            return <TextBubble key={id} side="out" text={step.text} />;
          case "image":
            return (
              <ImageBubble
                key={id}
                side={step.from}
                alt={step.alt}
                gradient={step.gradient}
                caption={step.caption}
                tag={step.tag}
              />
            );
          case "system":
            return <SystemBubble key={id} text={step.text} />;
          case "voice_call":
            return <VoiceCallCard key={id} active={!!voiceActive} caption={step.caption} />;
          case "cta":
            return (
              <CtaBubble
                key={id}
                text={step.text}
                primary={step.primary}
                secondary={step.secondary}
              />
            );
          default:
            return null;
        }
      })}
      {typing && <TypingBubble side={typing} />}
    </div>
  );
}

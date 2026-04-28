import clsx from "clsx";

type Tone = "parchment" | "linen" | "white" | "clay-light" | "depth" | "surface";

interface SectionProps {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  id?: string;
}

const TONE_CLASS: Record<Tone, string> = {
  parchment: "bg-parchment",
  linen: "bg-linen",
  white: "bg-white",
  "clay-light": "bg-clay-light",
  depth: "bg-biz-depth text-biz-ink",
  surface: "bg-biz-surface text-biz-ink",
};

export function Section({ tone = "parchment", className, children, id }: SectionProps) {
  return (
    <section id={id} className={clsx("py-16 md:py-24", TONE_CLASS[tone], className)}>
      {children}
    </section>
  );
}

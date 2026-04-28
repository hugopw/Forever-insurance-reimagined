import { type LucideIcon } from "lucide-react";

interface PillarCardProps {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  body: string;
}

export function PillarCard({ icon: Icon, eyebrow, title, body }: PillarCardProps) {
  return (
    <article className="pillar-card flex flex-col">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-clay/10 text-clay">
        <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden />
      </div>
      <p className="eyebrow mt-5">{eyebrow}</p>
      <h3 className="display-sm mt-2">{title}</h3>
      <p className="body-soft mt-3">{body}</p>
    </article>
  );
}

import { ChevronLeft, Phone, Video } from "lucide-react";

interface WhatsAppHeaderProps {
  name: string;
  subtitle: string;
  avatarBg: string;
  avatarLetter: string;
}

export function WhatsAppHeader({ name, subtitle, avatarBg, avatarLetter }: WhatsAppHeaderProps) {
  return (
    <div
      className="flex items-center gap-3 px-3 py-2.5"
      style={{ background: "var(--color-wa-header)" }}
    >
      <ChevronLeft className="h-5 w-5 text-white shrink-0" strokeWidth={2.5} />
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white font-display font-semibold text-base shadow-sm"
        style={{ background: avatarBg }}
      >
        {avatarLetter}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-white text-sm font-semibold truncate leading-tight">{name}</p>
        <p className="text-white/75 text-xs truncate leading-tight">{subtitle}</p>
      </div>
      <Video className="h-5 w-5 text-white" strokeWidth={2} />
      <Phone className="h-5 w-5 text-white" strokeWidth={2} />
    </div>
  );
}

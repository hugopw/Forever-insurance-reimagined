import clsx from "clsx";

interface PhoneFrameProps {
  children: React.ReactNode;
  time?: string;
  carrier?: string;
  className?: string;
}

export function PhoneFrame({ children, time = "9:41", carrier = "EE", className }: PhoneFrameProps) {
  return (
    <div className={clsx("mx-auto", className)}>
      <div
        className="relative w-[376px] h-[760px] rounded-[44px] p-[10px] shadow-[0_30px_60px_-20px_rgba(28,23,20,0.45),0_18px_30px_-15px_rgba(28,23,20,0.30)]"
        style={{
          background: "linear-gradient(180deg,#1A1A1C 0%,#0E0E10 100%)",
        }}
      >
        {/* inner ring */}
        <div className="absolute inset-[4px] rounded-[40px] pointer-events-none" style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }} />

        {/* screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-wa-wallpaper flex flex-col">
          {/* Status bar */}
          <div className="relative flex h-9 items-center justify-between px-7 text-[12px] font-semibold text-white" style={{ background: "var(--color-wa-header)" }}>
            <span className="font-mono">{time}</span>
            {/* Notch */}
            <div className="absolute left-1/2 top-1/2 h-5 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black" aria-hidden />
            <div className="flex items-center gap-1.5">
              <span className="text-[10px]">{carrier}</span>
              <span aria-hidden>📶</span>
              <span aria-hidden>🔋</span>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

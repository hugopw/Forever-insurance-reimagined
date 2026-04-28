import clsx from "clsx";

interface EyebrowProps {
  tone?: "clay" | "sage" | "lime" | "soft";
  children: React.ReactNode;
}

export function Eyebrow({ tone = "clay", children }: EyebrowProps) {
  return (
    <span
      className={clsx(
        "eyebrow",
        tone === "sage" && "eyebrow-sage",
        tone === "lime" && "eyebrow-lime",
        tone === "soft" && "eyebrow-soft"
      )}
    >
      {children}
    </span>
  );
}

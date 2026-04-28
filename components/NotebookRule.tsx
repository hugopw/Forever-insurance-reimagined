export function NotebookRule({ className }: { className?: string }) {
  return <div aria-hidden className={`notebook-rule ${className ?? ""}`} />;
}

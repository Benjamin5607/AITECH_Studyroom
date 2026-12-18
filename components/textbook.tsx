import type { ReactNode } from "react";

export function Note({
  tone,
  title,
  children,
}: {
  tone: "exam" | "trap" | "keep";
  title: string;
  children: ReactNode;
}) {
  const toneClass =
    tone === "exam"
      ? "border-amber-700/50 bg-amber-50"
      : tone === "trap"
        ? "border-rose-800/40 bg-rose-50"
        : "border-teal-800/40 bg-teal-50";
  return (
    <aside className={`my-4 rounded-2xl border-l-4 px-4 py-3 ${toneClass}`}>
      <p className="text-xs font-bold tracking-wide">{title}</p>
      <div className="mt-1 text-sm leading-7">{children}</div>
    </aside>
  );
}

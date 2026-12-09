import type { ReactNode } from "react";

/** Small teal italic serif label above a section heading (the `.eyebrow` style). */
export default function SectionLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`eyebrow ${className}`.trim()}>{children}</p>;
}

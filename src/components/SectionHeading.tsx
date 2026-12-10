import type { ReactNode } from "react";
import SectionLabel from "./SectionLabel";

// A section's teal label and its heading. Put the important two or three words in <em className="text-accent">.
export default function SectionHeading({ label, children, className = "" }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {label && <SectionLabel>{label}</SectionLabel>}
      <h2 className={`${label ? "mt-3 " : ""}text-[30px] leading-9 tracking-[-0.5px]`}>{children}</h2>
    </div>
  );
}

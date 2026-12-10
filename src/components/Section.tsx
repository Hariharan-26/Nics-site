import type { ReactNode } from "react";

// A page section: side gutters, the standard top and bottom space (56 px, 64 px from tablet up) and the 1520 px content width.
export default function Section({ id, bg = "", className = "", children }: { id?: string; bg?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`safe-x py-14 sm:py-16 ${bg} ${className}`}>
      <div className="mx-auto max-w-[1520px]">{children}</div>
    </section>
  );
}

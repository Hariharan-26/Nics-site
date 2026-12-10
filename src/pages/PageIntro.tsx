import type { ReactNode } from "react";
import SectionLabel from "../components/SectionLabel";

// The top of an inner page: label, title and a short line, on the pale background under the solid header.
// `aside` (for example a photo) sits to the right from 1024 px and under the text below that.
export default function PageIntro({
  label,
  title,
  accent,
  children,
  aside,
  actions,
}: {
  label: string;
  title: string;
  accent: string;
  children: ReactNode;
  aside?: ReactNode;
  /** Buttons under the intro line. */
  actions?: ReactNode;
}) {
  return (
    <div className={`bg-paper safe-x pb-16 pt-16 sm:pt-20 ${aside ? "lg:flex lg:min-h-[calc(100svh-80px)] lg:items-center" : ""}`}>
      <div className={`mx-auto w-full max-w-[1520px] ${aside ? "grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-16" : ""}`}>
        <div>
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-[18px] max-w-[820px] text-balance text-[42px] leading-[1.04] tracking-[-0.02em] sm:text-[52px] sm:leading-[54px]">
            <span>{title}</span> <em className="text-accent">{accent}</em>
          </h1>
          <p className="mt-6 max-w-[640px] text-lg leading-[1.4] text-muted sm:text-lead">{children}</p>
          {actions && <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div>}
        </div>
        {aside}
      </div>
    </div>
  );
}

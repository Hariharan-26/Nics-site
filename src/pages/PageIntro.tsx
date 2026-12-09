import type { ReactNode } from "react";
import SectionLabel from "../components/SectionLabel";

// The top of an inner page: label, title and a short line. Sits under the solid header.
export default function PageIntro({
  label,
  title,
  accent,
  children,
}: {
  label: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-paper safe-x pb-16 pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1520px]">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-[18px] max-w-[820px] text-[34px] leading-[1.15] tracking-[-0.64px] sm:text-[52px] sm:leading-[54px]">
          <span>{title}</span> <em className="text-accent">{accent}</em>
        </h1>
        <p className="mt-6 max-w-[640px] text-lg leading-[1.4] text-muted sm:text-lead">{children}</p>
      </div>
    </div>
  );
}

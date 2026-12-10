import { useEffect, useRef } from "react";

export type ChipItem = { id: string; label: string };

// The sticky in-page navigation: a row of links, the one for the section being read in teal with an underline.
// Used on the About page and on the service pages. Where it sticks (and its background) comes from `className`.
export default function ChipNav({
  items,
  active,
  onSelect,
  className = "",
}: {
  items: ChipItem[];
  active: string | null;
  onSelect: (id: string) => void;
  className?: string;
}) {
  const bar = useRef<HTMLElement>(null);

  // On phones the row scrolls sideways: keep the active item centred in it.
  useEffect(() => {
    const row = bar.current;
    const chip = row?.querySelector<HTMLElement>("[aria-current]");
    if (row && chip) row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      ref={bar}
      aria-label="On this page"
      className={`[scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-lg:[mask-image:linear-gradient(to_right,transparent,#000_20px,#000_calc(100%-20px),transparent)] flex gap-2 overflow-x-auto ${className}`}
    >
      {items.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          aria-current={active === id ? "true" : undefined}
          className={`relative shrink-0 cursor-pointer px-4 py-2 text-sm transition-colors after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:bg-accent after:transition-opacity hover:text-accent ${active === id ? "font-medium text-accent after:opacity-100" : "after:opacity-0 hover:after:opacity-100"}`}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

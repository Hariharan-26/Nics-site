import { useEffect, useRef, useState } from "react";
import BulletList from "./BulletList";

export type Highlight = { name: string; text: string; items: string[]; image: string; imageClass?: string };

// Tabs across the top; the chosen one shows a photo on the left and its text and points on the right.
export default function HighlightTabs({ highlights }: { highlights: Highlight[] }) {
  const [current, setCurrent] = useState(0);
  const item = highlights[current];
  const listRef = useRef<HTMLDivElement>(null);

  // Slide the row so the chosen tab sits at the left and the next one in the queue shows.
  useEffect(() => {
    const list = listRef.current;
    const tab = document.getElementById(`highlight-tab-${current}`);
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: tab.offsetLeft - 8, behavior: reduce ? "auto" : "smooth" });
  }, [current]);

  const onKey = (event: React.KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (current + step + highlights.length) % highlights.length;
    setCurrent(next);
    document.getElementById(`highlight-tab-${next}`)?.focus();
  };

  return (
    <div>
      <div ref={listRef} role="tablist" aria-label="How we help" onKeyDown={onKey} className="mx-auto mb-4 flex w-full max-w-full sm:w-fit gap-2 overflow-x-auto px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {highlights.map((highlight, index) => (
          <button
            key={highlight.name}
            id={`highlight-tab-${index}`}
            role="tab"
            type="button"
            aria-selected={index === current}
            aria-controls="highlight-panel"
            tabIndex={index === current ? 0 : -1}
            onClick={() => setCurrent(index)}
            className={`min-h-12 min-w-[150px] flex-1 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-5 border text-sm font-medium transition-colors sm:text-base sm:min-w-[210px] ${index === current ? "border-accent bg-accent text-white" : "border-white/30 bg-[#1b3a80] text-white hover:border-accent-light hover:bg-[#244a9c]"}`}
          >
            {index === current && (
              <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" className="mr-2 inline-block align-[-2px]">
                <path d="M5 12l5 5 9-10" />
              </svg>
            )}
            {highlight.name}
          </button>
        ))}
      </div>
      <div
        id="highlight-panel"
        role="tabpanel"
        aria-labelledby={`highlight-tab-${current}`}
        className="grid items-center gap-6 rounded-card bg-paper p-5 sm:p-8 lg:grid-cols-[467px_minmax(0,1fr)] lg:gap-12 lg:p-10 lg:px-12"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-line lg:aspect-auto lg:h-[350px] lg:w-[467px]">
          <img src={item.image} alt="" className={`h-full w-full object-cover ${item.imageClass ?? ""}`} />
        </div>
        <div>
          <h3 className="text-[26px] leading-tight tracking-[-0.4px] sm:text-[32px]">{item.name}</h3>
          <p className="mt-3 text-lg leading-[1.5] text-muted">{item.text}</p>
          <BulletList items={item.items} className="mt-5 space-y-2.5" />
        </div>
      </div>
    </div>
  );
}

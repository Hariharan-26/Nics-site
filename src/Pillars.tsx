import { useEffect, useRef, useState } from "react";

// Three pillars below the hero, as an endless carousel. The centre card is the active one.
// Photos are from Unsplash (free licence), in public/pillars/.
const pillars = [
  {
    name: "Human Resource",
    text: "End-to-end management: compliance, recruitment and payroll.",
    service: "people",
    image: "/pillars/hr.jpg",
  },
  {
    name: "Business Advisory",
    text: "Accounting services, tax services and auditing services.",
    service: "bookkeeping",
    image: "/pillars/advisory.jpg",
  },
  {
    name: "Information Technology",
    text: "MIS automation, finance automation and process automation.",
    service: "automation",
    image: "/pillars/it.jpg",
  },
];

const AUTO_MS = 5000;
const START = 1; // Business Advisory

const styles = `
.pillar-stage { position: relative; height: 480px; overflow: hidden; touch-action: pan-y; user-select: none; }
.pillar-slide {
  position: absolute; top: 50%; left: calc(50% + var(--offset) * 86%);
  width: 82%; height: 100%; transform: translate(-50%, -50%); opacity: 0;
  transition: left 1s, width 1s, height 1s, opacity 1s;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
.pillar-slide[data-shown] { opacity: 1; }

/* clip-path rounds the photo and overlay together, avoiding a dark fringe at the corners. */
.pillar-slide button { isolation: isolate; clip-path: inset(0 round 12px); }
.pillar-slide img { transition: filter 450ms, transform 450ms; }

/* Side cards are image only; the tag and panel fade in as a card reaches the centre. */
.pillar-tag, .pillar-panel { opacity: 0; transition: opacity 400ms; }
.pillar-slide[data-active] :is(.pillar-tag, .pillar-panel) { opacity: 1; transition-delay: 500ms; }

.pillar-panel {
  position: absolute; left: 16px; right: 16px; bottom: 16px; height: 128px;
  display: flex; flex-direction: column; justify-content: center; padding: 20px;
  border-radius: 16px; background: rgba(255, 255, 255, 0.86); backdrop-filter: blur(14px); overflow: hidden;
}
.pillar-slide[data-active] .pillar-panel {
  transition: opacity 400ms 500ms, left 450ms, right 450ms, bottom 450ms, height 450ms, border-radius 450ms, padding 450ms;
}
.pillar-name, .pillar-more { display: none; }

/* Touch screens have no hover, so the button is always shown. */
@media (hover: none) {
  .pillar-panel { height: 184px; }
  .pillar-more { display: inline-flex; }
}

/* Mouse over or keyboard focus: the panel grows to cover the card. */
@media (hover: hover) {
  .pillar-slide[data-active]:hover .pillar-panel,
  .pillar-slide[data-active]:has(:focus-visible) .pillar-panel {
    /* 2px past every edge, so no sliver of photo shows around it. */
    left: -2px; right: -2px; bottom: -2px; height: calc(100% + 4px); justify-content: flex-start; border-radius: 0; padding: 34px;
    background: rgba(255, 255, 255, 0.9); backdrop-filter: none;
  }
  .pillar-slide[data-active]:hover :is(.pillar-name, .pillar-more),
  .pillar-slide[data-active]:has(:focus-visible) :is(.pillar-name, .pillar-more) { display: inline-flex; }
  .pillar-slide[data-active]:hover img,
  .pillar-slide[data-active]:has(:focus-visible) img { filter: blur(14px); transform: scale(1.12); }
  .pillar-slide[data-active]:hover .pillar-tag,
  .pillar-slide[data-active]:has(:focus-visible) .pillar-tag { opacity: 0; transition-delay: 0s; }
}

/* Desktop: 3:4 cards, centre sized to the window, sides 60% of it. */
@media (min-width: 1024px) {
  .pillar-stage { --h: clamp(420px, min(82svh, 46vw), 560px); height: var(--h); }
  .pillar-slide {
    left: calc(50% + var(--offset) * (var(--h) * 0.6 + clamp(24px, 6vw, 96px)));
    width: calc(var(--h) * 0.45); height: calc(var(--h) * 0.6);
  }
  .pillar-slide[data-active] { width: calc(var(--h) * 0.75); height: var(--h); }
}
@media (prefers-reduced-motion: reduce) { .pillar-slide, .pillar-slide * { transition: none !important; } }
`;

const icons = {
  pause: "M8 5v14M16 5v14",
  play: "M7 5l12 7-12 7z",
  previous: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
};

function Control({
  icon,
  label,
  onClick,
}: {
  icon: keyof typeof icons;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-md bg-[#f1f3f8] text-[#031338] hover:bg-[#e3f2f4]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d={icons[icon]} />
      </svg>
    </button>
  );
}

export default function Pillars({ onSelect }: { onSelect: (service: string) => void }) {
  // Counts up and down without limit; the card shown is position modulo three.
  const [position, setPosition] = useState(START);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [held, setHeld] = useState(false); // mouse on the centre card, or keyboard focus on the cards
  const [inView, setInView] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const move = (step: number) => setPosition((value) => value + step);

  useEffect(() => {
    if (paused || held || !inView) return;
    const timer = setTimeout(() => move(1), AUTO_MS);
    return () => clearTimeout(timer);
  }, [position, paused, held, inView]);

  useEffect(() => {
    const element = stage.current!;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.5),
      {
        threshold: [0, 0.5],
      },
    );
    observer.observe(element);

    // Sideways trackpad scroll, or Shift + mouse wheel. Normal wheel still scrolls the page.
    let last = 0;
    const onWheel = (event: WheelEvent) => {
      const sideways = event.shiftKey ? event.deltaX || event.deltaY : event.deltaX;
      if (!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      if (Math.abs(sideways) < 10 || event.timeStamp - last < 700) return;
      last = event.timeStamp;
      move(Math.sign(sideways));
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      observer.disconnect();
      element.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Arrow keys work while the cards are on screen, or when something in the carousel has focus.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
      const inside = stage.current!.parentElement!.contains(event.target as Node);
      if (!inside && !(inView && event.target === document.body)) return;
      event.preventDefault();
      if (stage.current!.contains(event.target as Node)) stage.current!.focus();
      move(step);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView]);

  return (
    <section aria-labelledby="pillars-title" className="px-5 pt-12 sm:px-8 lg:px-14">
      <style>{styles}</style>
      <div className="mx-auto max-w-[1520px]">
        <div className="reveal text-center">
          <h2
            id="pillars-title"
            className="text-[34px] leading-[1.15] tracking-[-0.64px] sm:text-[40px] sm:leading-[46px]"
          >
            Built on <em className="text-[#067282]">three pillars</em>
          </h2>
          <p className="mt-4 text-lg leading-[1.4] text-[#4a5568] sm:text-[20px] sm:tracking-[-0.36px]">
            Advisory, people and technology, delivered by one accountable team.{" "}
            <br className="hidden sm:block" />
            Together they keep your books accurate, your people compliant and your reports on time.
          </p>
        </div>

        <div
          className="mx-auto mt-10 max-w-[1232px]"
          role="group"
          aria-roledescription="carousel"
          aria-label="Our pillars"
        >
          <div
            ref={stage}
            tabIndex={0}
            className="pillar-stage"
            // Wait only while the mouse moves over the centre card. A cursor left resting after
            // scrolling the page, or a finger tap, does not stop the auto scroll.
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse") return;
              setHeld(!!(event.target as Element).closest(".pillar-slide[data-active]"));
            }}
            onPointerLeave={() => {
              setHeld(false);
              dragStart.current = null;
            }}
            onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
            onBlur={() => setHeld(false)}
            onPointerDown={(event) => {
              dragStart.current = event.clientX;
              dragged.current = false;
            }}
            onPointerUp={(event) => {
              if (dragStart.current === null) return;
              const distance = event.clientX - dragStart.current;
              dragStart.current = null;
              if (Math.abs(distance) < 50) return;
              dragged.current = true;
              move(distance < 0 ? 1 : -1);
            }}
          >
            {/* One extra card on each side slides in as another leaves, so no space is ever empty. */}
            {[-2, -1, 0, 1, 2].map((offset) => {
              const slot = position + offset;
              const pillar = pillars[((slot % 3) + 3) % 3];
              const active = offset === 0;
              const shown = Math.abs(offset) <= 1;
              return (
                <div
                  key={slot}
                  className="pillar-slide"
                  style={{ "--offset": offset } as React.CSSProperties}
                  data-active={active || undefined}
                  data-shown={shown || undefined}
                  inert={!shown}
                >
                  <button
                    type="button"
                    aria-label={
                      active ? `${pillar.name}: ${pillar.text} Learn more` : `Show ${pillar.name}`
                    }
                    onClick={() => {
                      if (dragged.current) return void (dragged.current = false);
                      if (active) return onSelect(pillar.service);
                      stage.current!.focus({ preventScroll: true });
                      move(offset);
                    }}
                    className="relative block h-full w-full cursor-pointer overflow-hidden rounded-xl text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#067282]"
                  >
                    <img
                      src={pillar.image}
                      alt=""
                      draggable={false}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span className="pillar-tag absolute left-4 top-4 rounded-lg border border-white/60 bg-[#031338]/75 px-4 py-2 text-xs font-medium uppercase tracking-wide text-white">
                      {pillar.name}
                    </span>
                    <span className="pillar-panel text-[#031338]">
                      <span className="pillar-name mb-4 text-[26px] leading-[1.2]">
                        {pillar.name}
                      </span>
                      <span className="block text-lg leading-[1.4]">{pillar.text}</span>
                      <span className="pillar-more mt-auto h-11 items-center self-end rounded-full bg-[#067282] px-5 text-sm font-medium uppercase tracking-wide text-white">
                        Learn more
                      </span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex gap-3">
            <Control
              icon={paused ? "play" : "pause"}
              label={paused ? "Start auto scroll" : "Pause auto scroll"}
              onClick={() => setPaused(!paused)}
            />
            <Control icon="previous" label="Previous pillar" onClick={() => move(-1)} />
            <Control icon="next" label="Next pillar" onClick={() => move(1)} />
          </div>
        </div>
      </div>
    </section>
  );
}

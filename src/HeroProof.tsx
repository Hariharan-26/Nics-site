import { useEffect, useRef, useState } from "react";

// Two containers overlapping the bottom of the hero: approach, sectors and clients, beside a photo.
// The photo is a stock image until there is a team photo.
const PHOTO = "/pillars/hr.jpg";
// Sectors we serve is hidden for now. Uncomment this list and its block below to show it.
/*
const sectors = [
  "Banking & Financial Services",
  "Manufacturing",
  "Retail",
  "Real Estate",
  "Healthcare",
  "IT / ITES",
];
*/

// Logos are in public/clients/. A client without a file shows as its name.
// Width and height are smaller than the files, so they are never scaled up.
const clients: { name: string; logo?: string; size?: [number, number] }[] = [
  { name: "EMG Group", logo: "/clients/emg.png", size: [74, 56] },
  { name: "Hershey's India", logo: "/clients/hersheys.png", size: [100, 36] },
  { name: "Bangs Resto Venture", logo: "/clients/bangs.png", size: [86, 56] },
  { name: "Cholamandalam", logo: "/clients/chola.png", size: [100, 38] },
  { name: "HDFC Life", logo: "/clients/hdfc-life.png", size: [100, 46] },
  { name: "Polaris", logo: "/clients/polaris.png", size: [100, 28] },
  { name: "Khwaahish Diamonds", logo: "/clients/khwaahish.png", size: [100, 37] },
  { name: "GEM Granites", logo: "/clients/gem.png", size: [100, 46] },
];

const styles = `
.client-track { display: flex; width: max-content; }
.client-window { overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; scrollbar-width: none; cursor: grab; user-select: none; mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.client-window::-webkit-scrollbar { display: none; }
.client-window:active { cursor: grabbing; }
/* Black and white until the mouse is over a logo (or it is tapped). */
.client-track img { filter: grayscale(1); opacity: 0.7; transition: filter 250ms, opacity 250ms; }
.client-track li:hover img { filter: none; opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .client-track { width: auto; }
  .client-track ul { flex-wrap: wrap; row-gap: 12px; }
  .client-track ul + ul, .client-pause { display: none; }
  .client-window { mask-image: none; }
}
`;

export default function HeroProof() {
  const [paused, setPaused] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  // What is holding the auto scroll: a mouse or keyboard on the strip, a finger, or a recent swipe.
  const hold = useRef({ mouse: false, touch: false, focus: false, until: 0 });

  // The strip scrolls natively, so it can also be moved by hand. It loops over two identical lists.
  useEffect(() => {
    const el = strip.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let position = el.scrollLeft;
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      const loop = el.querySelector("ul")!.offsetWidth;
      const { mouse, touch, focus, until } = hold.current;
      if (!still.matches) {
        if (paused || mouse || touch || focus || now < until) {
          position = el.scrollLeft;
          // Jump to the matching spot in the other list, so scrolling by hand never ends.
          if (!touch && position < 1) el.scrollLeft = position += loop;
          else if (!touch && position >= loop + 1) el.scrollLeft = position -= loop;
        } else {
          position = (position + (loop / 40) * seconds) % loop;
          el.scrollLeft = position;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  // Give a swipe or trackpad scroll time to settle before moving again.
  const wait = () => (hold.current.until = performance.now() + 1500);

  return (
    <section aria-label="About our work" className="relative z-[5] -mt-20 safe-x lg:-mt-40">
      <style>{styles}</style>
      <div className="mx-auto grid max-w-[1520px] gap-6 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-7 rounded-xl border border-[#e1e6f2] bg-white p-6 text-[#031338] lg:p-10">
      <div>
        <h2 className="text-sm font-medium text-[#067282]">Our approach</h2>
        <p className="mt-2.5 text-lg leading-[1.45] lg:text-[22px]">
          Strong regulatory grounding and a practical, business-first approach to bookkeeping,
          back-office finance and human resources.
        </p>
      </div>
      {/*
      <div>
        <h2 className="text-sm font-medium text-[#067282]">Sectors we serve</h2>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {sectors.map((sector) => (
            <li className="rounded-full border border-[#e1e6f2] bg-[#f6f8fc] px-4 py-2 text-sm" key={sector}>
              {sector}
            </li>
          ))}
        </ul>
      </div>
      */}
      <div className="mt-auto">
        <h2 className="text-sm font-medium text-[#067282]">Representative clients</h2>
        <div className="mt-4 flex min-w-0 items-center gap-3">
          <div
            ref={strip}
            className="client-window min-w-0 flex-1"
            tabIndex={0}
            role="group"
            aria-label="Client logos, scrollable"
            onPointerEnter={(event) => event.pointerType === "mouse" && (hold.current.mouse = true)}
            onPointerLeave={(event) => event.pointerType === "mouse" && (hold.current.mouse = false)}
            onPointerDown={(event) => event.pointerType === "mouse" && event.currentTarget.setPointerCapture(event.pointerId)}
            onPointerMove={(event) => {
              // Touch screens swipe by themselves; a mouse needs dragging.
              if (event.pointerType === "mouse" && event.buttons === 1) event.currentTarget.scrollLeft -= event.movementX;
            }}
            onTouchStart={() => (hold.current.touch = true)}
            onTouchEnd={() => {
              hold.current.touch = false;
              wait();
            }}
            onTouchCancel={() => {
              hold.current.touch = false;
              wait();
            }}
            onWheel={wait}
            onFocus={(event) => (hold.current.focus = event.currentTarget.matches(":focus-visible"))}
            onBlur={() => (hold.current.focus = false)}
          >
            <div className="client-track">
              {/* Two identical lists make the loop seamless. */}
              {[false, true].map((copy) => (
                <ul className="flex shrink-0 items-center" aria-hidden={copy || undefined} key={String(copy)}>
                  {clients.map((client) => (
                    <li className="flex h-14 items-center whitespace-nowrap pr-14 text-lg text-[#4a5568]" key={client.name}>
                      {client.logo ? (
                        <img draggable={false} src={client.logo} alt={client.name} width={client.size![0]} height={client.size![1]} />
                      ) : (
                        client.name
                      )}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Start client scroll" : "Pause client scroll"}
            className="client-pause flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e1e6f2]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d={paused ? "M7 5l12 7-12 7z" : "M8 5v14M16 5v14"} />
            </svg>
          </button>
        </div>
      </div>
      </div>
      <div className="relative min-h-60 overflow-hidden rounded-xl lg:min-h-[420px]">
        <img src={PHOTO} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      </div>
    </section>
  );
}

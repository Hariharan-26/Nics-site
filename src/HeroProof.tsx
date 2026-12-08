import { useState } from "react";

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
.client-track { display: flex; width: max-content; animation: client-scroll 40s linear infinite; }
.client-window { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.client-window:hover .client-track, .client-track[data-paused] { animation-play-state: paused; }
/* Black and white until the mouse is over a logo (or it is tapped). */
.client-track img { filter: grayscale(1); opacity: 0.7; transition: filter 250ms, opacity 250ms; }
.client-track li:hover img { filter: none; opacity: 1; }
@keyframes client-scroll { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .client-track { animation: none; width: auto; }
  .client-track ul { flex-wrap: wrap; row-gap: 12px; }
  .client-track ul + ul, .client-pause { display: none; }
  .client-window { mask-image: none; }
}
`;

export default function HeroProof() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="About our work" className="relative z-[5] -mt-20 px-5 sm:px-8 lg:-mt-40 lg:px-14">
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
          <div className="client-window min-w-0 flex-1">
            <div className="client-track" data-paused={paused || undefined}>
              {/* Two identical lists make the loop seamless. */}
              {[false, true].map((copy) => (
                <ul className="flex shrink-0 items-center" aria-hidden={copy || undefined} key={String(copy)}>
                  {clients.map((client) => (
                    <li className="flex h-14 items-center whitespace-nowrap pr-14 text-lg text-[#4a5568]" key={client.name}>
                      {client.logo ? (
                        <img src={client.logo} alt={client.name} width={client.size![0]} height={client.size![1]} />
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

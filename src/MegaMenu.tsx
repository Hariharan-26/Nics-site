import { useState } from "react";

// The Services menu: three sections (the pillars), each listing its services.
// Item text comes from the services list in App.tsx.
type Service = { id: string; name: string; summary: string; included: [string, string][] };
type Props = { services: Service[]; onSelect: (event: React.MouseEvent, id: string) => void };

const sections = [
  {
    name: "Business Advisory",
    text: "Accounting, tax and auditing services.",
    photo: "/pillars/advisory.jpg",
    ids: ["bookkeeping", "audit"],
  },
  {
    name: "Human Resource",
    text: "End-to-end management: compliance, recruitment and payroll.",
    photo: "/pillars/hr.jpg",
    ids: ["people"],
  },
  {
    name: "Information Technology",
    text: "MIS, finance and process automation.",
    photo: "/pillars/it.jpg",
    ids: ["reporting", "automation"],
  },
];

const label = "text-xs font-medium uppercase tracking-[0.1em] text-[#5b6478]";

// Desktop: a full-width panel under the header.
export function MegaPanel({ services, onSelect }: Props) {
  const [active, setActive] = useState(0);
  const section = sections[active];
  const shown = section.ids.map((id) => services.find((service) => service.id === id)!);
  const single = shown.length === 1;

  return (
    <div
      id="services-menu"
      className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto border-b border-[#e1e6f2] bg-white font-normal text-[#031338] shadow-2xl"
    >
      <div className="mx-auto grid max-w-[1520px] grid-cols-[240px_200px_minmax(0,1fr)] px-14 xl:grid-cols-[300px_260px_minmax(0,1fr)]">
        <div className="border-r border-[#e1e6f2] py-8 pr-6">
          <p className={label}>Services for</p>
          <ul className="mt-4 space-y-1">
            {sections.map((item, index) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={index === active}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-lg ${index === active ? "bg-[#e3f2f4] text-[#031338]" : "text-[#4a5568]"}`}
                >
                  {item.name}
                  <span aria-hidden="true">›</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="px-8 py-8">
          <p className={label}>Overview</p>
          <img src={section.photo} alt="" className="mt-4 aspect-[2/1] w-full rounded-lg object-cover" />
          <p className="mt-4 text-[15px] leading-relaxed text-[#4a5568]">
            <span className="font-medium text-[#031338]">{section.name}</span>: {section.text}
          </p>
          <a
            href={`#service-${section.ids[0]}`}
            onClick={(event) => onSelect(event, section.ids[0])}
            className="mt-3 inline-block border-b border-current pb-0.5 text-[15px] font-medium"
          >
            Learn more
          </a>
        </div>
        <div className={`grid content-start gap-x-8 py-8 ${single ? "" : "grid-cols-2"}`}>
          {shown.map((service) => (
            <div key={service.id}>
              <a
                href={`#service-${service.id}`}
                onClick={(event) => onSelect(event, service.id)}
                className={`block px-3 hover:text-[#067282] ${label}`}
              >
                {service.name}
              </a>
              <ul className={`mt-2 grid content-start gap-1 ${single ? "grid-cols-2 gap-x-8" : ""}`}>
                {service.included.slice(0, 4).map(([title, text]) => (
                  <li key={title}>
                    <a
                      href={`#service-${service.id}`}
                      onClick={(event) => onSelect(event, service.id)}
                      className="block rounded-lg px-3 py-2.5 hover:bg-[#f6f8fc]"
                    >
                      <span className="block text-[15px] font-medium">{title}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-[#5b6478]">{text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Phones and tablets: a full-screen menu with two screens (main menu, services).
export function MobileMenu({ services, onSelect, onClose }: Props & { onClose: () => void }) {
  const [showServices, setShowServices] = useState(false);
  // The service whose items are showing.
  const [openId, setOpenId] = useState("");
  const row = "flex min-h-14 w-full items-center justify-between gap-4 border-b border-[#e1e6f2] py-3 text-left text-lg";

  return (
    <nav
      className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] bg-white text-[#031338] lg:hidden"
      aria-label="Mobile navigation"
    >
      {/* The key starts each screen at the top. */}
      <div key={String(showServices)} className="h-full overflow-y-auto overscroll-contain px-5 pb-10 pt-2 sm:px-8">
        {showServices && (
          <button
            type="button"
            autoFocus
            onClick={() => setShowServices(false)}
            className="flex min-h-12 items-center gap-2 text-[15px] font-medium text-[#067282]"
          >
            <span aria-hidden="true">‹</span>
            Back
          </button>
        )}

        {!showServices && (
          <>
            <button type="button" onClick={() => setShowServices(true)} className={row}>
              Services
              <span aria-hidden="true">›</span>
            </button>
            {["Why NICS", "DPDP", "About"].map((name) => (
              <a key={name} href="#about" onClick={onClose} className={row}>
                {name}
              </a>
            ))}
            <a href="#contact" onClick={onClose} className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-[#031338] font-medium text-white">
              Get in touch
            </a>
          </>
        )}

        {showServices &&
          sections.map((section) => (
          <div key={section.name} className="mt-4 first-of-type:mt-1">
            <h2 className="text-xl">{section.name}</h2>
            <p className="mt-0.5 text-sm text-[#4a5568]">{section.text}</p>
            {section.ids.map((id) => {
              const service = services.find((item) => item.id === id)!;
              return (
                <div key={id} className="mt-2">
                  <button
                    type="button"
                    aria-expanded={openId === id}
                    onClick={() => setOpenId(openId === id ? "" : id)}
                    className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-lg bg-[#e3f2f4] px-3 py-2 text-left ${label} !text-[#031338]`}
                  >
                    {service.name}
                    <span aria-hidden="true" className="text-xl font-normal">{openId === id ? "−" : "+"}</span>
                  </button>
                  {openId === id && (
                    <ul>
                      {service.included.slice(0, 4).map(([title, text]) => (
                        <li key={title}>
                          <a href={`#service-${id}`} onClick={(event) => onSelect(event, id)} className="block border-b border-[#e1e6f2] px-3 py-3">
                            <span className="block font-medium">{title}</span>
                            <span className="mt-0.5 block text-sm leading-snug text-[#5b6478]">{text}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
          ))}
      </div>
    </nav>
  );
}

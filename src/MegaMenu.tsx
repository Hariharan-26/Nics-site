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

// Phones and tablets: the three sections as expandable lists inside the mobile menu.
export function MegaList({ services, onSelect }: Props) {
  const [open, setOpen] = useState("");

  return (
    <ul className="space-y-1 pl-3">
      {sections.map((section) => (
        <li key={section.name}>
          <button
            type="button"
            aria-expanded={open === section.name}
            onClick={() => setOpen(open === section.name ? "" : section.name)}
            className="flex w-full items-center justify-between py-2 text-left"
          >
            {section.name}
            <span aria-hidden="true" className="text-lg">{open === section.name ? "−" : "+"}</span>
          </button>
          {open === section.name && (
            <ul className="border-l border-white/15">
              {section.ids.map((id) => {
                const service = services.find((item) => item.id === id)!;
                return (
                  <li key={id}>
                    <a href={`#service-${id}`} onClick={(event) => onSelect(event, id)} className="block px-4 py-2.5">
                      <span className="block font-medium">{service.name}</span>
                      <span className="mt-0.5 block text-sm text-[#c3cde8]">{service.summary}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

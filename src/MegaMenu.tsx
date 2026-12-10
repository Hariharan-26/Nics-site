import { useState } from "react";
import type { Service } from "./services";

// The Services menu: the six service groups, each listing what it includes.
type Props = { services: Service[]; onSelect: (event: React.MouseEvent, id: string) => void };

const label = "text-xs font-medium uppercase tracking-[0.1em] text-muted";

// What is shown for an item: the part before the colon, when there is one.
const short = (item: string) => item.split(":")[0];

// Desktop: a full-width panel under the header.
export function MegaPanel({ services, onSelect }: Props) {
  const [active, setActive] = useState(0);
  const service = services[active];

  return (
    <div
      id="services-menu"
      className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto border-b border-line bg-white font-normal text-ink shadow-2xl"
    >
      <div className="mx-auto grid max-w-[1632px] grid-cols-[240px_200px_minmax(0,1fr)] safe-x xl:grid-cols-[300px_260px_minmax(0,1fr)]">
        <div className="border-r border-line py-8 pr-6">
          <p className={label}>Our services</p>
          <ul className="mt-4 space-y-1">
            {services.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={index === active}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-lg ${index === active ? "bg-tint font-medium text-ink" : "text-muted"}`}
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
          <div className="mt-4 aspect-[2/1] w-full overflow-hidden rounded-lg">
            <img src={service.image} alt="" className={`h-full w-full object-cover ${service.imageClass ?? ""}`} />
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            <span className="font-medium text-ink">{service.name}</span>: {service.summary}.
          </p>
          <a
            href={`#/service/${service.id}`}
            onClick={(event) => onSelect(event, service.id)}
            className="mt-3 inline-block border-b border-current pb-0.5 text-[15px] font-medium"
          >
            Learn more
          </a>
        </div>
        <div className="py-8">
          <ul className="grid content-start gap-x-6 gap-y-0.5 xl:grid-cols-2">
            {service.items.map((item) => (
              <li key={item}>
                <a
                  href={`#/service/${service.id}`}
                  onClick={(event) => onSelect(event, service.id)}
                  className="group block rounded-lg px-3 py-2 hover:bg-tint focus-visible:bg-tint"
                >
                  <span className="block text-[15px] underline-offset-4 group-hover:text-accent group-hover:underline group-focus-visible:text-accent group-focus-visible:underline">
                    {short(item)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// Phones and tablets: a full-screen menu, one level at a time (main menu, then services).
export function MobileMenu({ services, onSelect, onClose }: Props & { onClose: () => void }) {
  // false: main menu. true: the list of services.
  const [showServices, setShowServices] = useState(false);
  // The service whose items are showing.
  const [openId, setOpenId] = useState("");
  const row = "flex min-h-14 w-full items-center justify-between gap-4 border-b border-line py-3 text-left text-lg";

  return (
    <nav
      className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] bg-white text-ink lg:hidden"
      aria-label="Mobile navigation"
    >
      {/* The key starts each level at the top. */}
      <div key={String(showServices)} className="h-full overflow-y-auto overscroll-contain safe-x pb-10 pt-2">
        {showServices ? (
          <>
            <button
              type="button"
              autoFocus
              onClick={() => setShowServices(false)}
              className="flex min-h-12 items-center gap-2 text-[15px] font-medium text-accent"
            >
              <span aria-hidden="true">‹</span>
              Back
            </button>
            <p className={`mt-2 ${label}`}>Our services</p>
            {services.map((service) => (
              <div key={service.id} className="mt-3">
                <button
                  type="button"
                  aria-expanded={openId === service.id}
                  onClick={() => setOpenId(openId === service.id ? "" : service.id)}
                  className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-lg bg-tint px-3 py-2 text-left text-[15px] font-medium`}
                >
                  {service.name}
                  <span aria-hidden="true" className="text-xl font-normal">{openId === service.id ? "−" : "+"}</span>
                </button>
                {openId === service.id && (
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>
                        <a
                          href={`#/service/${service.id}`}
                          onClick={(event) => onSelect(event, service.id)}
                          className="flex min-h-12 items-center border-b border-line px-3 py-2 text-[15px]"
                        >
                          {short(item)}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </>
        ) : (
          <>
            <a href="#/about" onClick={onClose} className={row}>
              About Us
            </a>
            <button type="button" onClick={() => setShowServices(true)} className={row}>
              Services
              <span aria-hidden="true">›</span>
            </button>
            <a href="#/career" onClick={onClose} className={row}>
              Career
            </a>
            <a href="#/contact" onClick={onClose} className={row}>
              Contact
            </a>
            <a href="#/contact" onClick={onClose} className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-ink font-medium text-white">
              Get in touch
            </a>
          </>
        )}
      </div>
    </nav>
  );
}

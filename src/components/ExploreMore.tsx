import type { Service } from "../services";
import SectionHeading from "./SectionHeading";
import Section from "./Section";

// The end of a service page: links to other services. One tall card on the left, two stacked on the right.
// Each is a tinted card with the service name on the left and its photo on the right.
export default function ExploreMore({ current, services }: { current: string; services: Service[] }) {
  const at = services.findIndex((service) => service.id === current);
  const others = [1, 2, 3].map((step) => services[(at + step) % services.length]);

  return (
    <Section>
      <SectionHeading>
        Explore <em className="text-accent">other services</em>
      </SectionHeading>
      <div className="reveal mt-8 grid gap-4 lg:grid-cols-2 lg:grid-rows-[119px_119px] lg:gap-6">
        {others.map((service, index) => (
          <a
            key={service.id}
            href={`#/service/${service.id}`}
            className={`group flex h-[119px] overflow-hidden rounded-card bg-tint transition-colors hover:bg-[#d3ebee] ${index === 0 ? "lg:row-span-2 lg:h-full sm:p-0" : "lg:h-full"}`}
          >
            <span className="flex w-1/2 flex-col p-5 sm:p-6">
              <span className={`text-ink ${index === 0 ? "text-xl leading-tight sm:text-[32px] sm:leading-10" : "text-xl leading-tight"}`}>
                {service.name}
              </span>
            </span>
            <span className="relative block w-1/2 overflow-hidden">
              <img
                src={service.image}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none ${service.imageClass ?? ""}`}
              />
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}

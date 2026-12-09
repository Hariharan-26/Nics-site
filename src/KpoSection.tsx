import Card from "./components/Card";
import SectionLabel from "./components/SectionLabel";
import { kpoServices } from "./kpo";

// Finance & Accounting KPO for Australia and New Zealand: a separate section after the five services.
export default function KpoSection() {
  return (
    <section id="kpo" className="scroll-mt-20 bg-paper safe-x py-24 sm:py-28 lg:py-[120px]">
      <div className="mx-auto max-w-[1520px]">
        <div className="reveal max-w-[760px]">
          <SectionLabel>Finance &amp; Accounting KPO</SectionLabel>
          <h2 className="mt-[18px] text-h2-sm leading-[1.15] tracking-[-0.64px] sm:text-h2 sm:leading-[46px]">
            <span>Accounting support for</span>{" "}
            <em className="text-accent">Australia and New Zealand</em>
          </h2>
          <p className="mt-4 text-lg leading-[1.4] text-muted sm:text-lead sm:tracking-[-0.36px]">
            A dedicated team that works in your accounting platform and to your reporting calendar,
            from daily bookkeeping to management reports.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {kpoServices.map((service, index) => (
            <Card
              key={service.name}
              className="reveal flex flex-col p-6 lg:p-8"
              style={{ transitionDelay: `${(index % 3) * 60}ms` }}
            >
              <h3 className="text-2xl leading-tight">{service.name}</h3>
              <p className="mt-3 font-medium text-accent">{service.headline}</p>
              <p className="mt-2 leading-7 text-muted">{service.text}</p>
              <p className="mt-5 text-sm font-medium">{service.lead}</p>
              <ul className="mt-2 space-y-1.5 text-[15px] text-muted">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              {service.closing && <p className="mt-5 text-[15px]">{service.closing}</p>}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

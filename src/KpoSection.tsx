import BulletList from "./components/BulletList";
import Card from "./components/Card";
import type { KpoService } from "./kpo";
import { kpoServices } from "./kpo";

// The Finance & Accounting KPO write-ups, shown inside the Global Capability Centre service panel.
export default function KpoDetails({ details = kpoServices, columns = true }: { details?: KpoService[]; columns?: boolean }) {
  return (
    <div className={`grid gap-4 ${columns ? "sm:grid-cols-2" : ""}`}>
      {details.map((service) => (
        <Card key={service.name} className="flex flex-col p-5 lg:p-6">
          <h4 className="text-xl leading-tight">{service.name}</h4>
          <p className="mt-2 font-medium text-accent">{service.headline}</p>
          <p className="mt-2 text-[15px] leading-6 text-muted">{service.text}</p>
          <p className="mt-4 text-sm font-medium">{service.lead}</p>
          <BulletList items={service.items} className="mt-2 space-y-1.5 text-[15px] text-muted" />
          {service.closing && <p className="mt-4 text-[15px]">{service.closing}</p>}
        </Card>
      ))}
    </div>
  );
}

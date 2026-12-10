import { useEffect, useState } from "react";
import Button from "../components/Button";
import Card from "../components/Card";
import ChipNav from "../components/ChipNav";
import { Dot } from "../components/BulletList";
import ExploreMore from "../components/ExploreMore";
import HighlightTabs from "../components/HighlightTabs";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { services } from "../services";
import PageIntro from "./PageIntro";

const slug = (name: string) => `part-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;

// Shows a headline with the important words in the serif italic accent style.
function Accented({ text, accent }: { text: string; accent?: string }) {
  const at = accent ? text.indexOf(accent) : -1;
  if (!accent || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em className="text-accent">{accent}</em>
      {text.slice(at + accent.length)}
    </>
  );
}

// A page for one service ("#/service/<id>"), built from services.ts. Layout: intro, a sticky bar (service name,
// in-page navigation, "Get in touch"), then one section per part of the service (heading, text, what is covered).
// The closing "Get in touch" band is the shared footer banner. Headings, sections and navigation are the shared
// components, so they match the About page.
export default function ServicePage({ id, headerHidden }: { id: string; headerHidden: boolean }) {
  const service = services.find((item) => item.id === id);
  const parts = service?.details ?? [];
  const [active, setActive] = useState("overview");

  // The tabs: Overview, then each part of the service.
  const tabs = [
    { id: "overview", label: "Overview" },
    ...(parts.length ? parts.map((part) => ({ id: slug(part.name), label: part.name })) : [{ id: "included", label: "What’s included" }]),
  ];

  // Highlight the tab of the part being read.
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = "overview";
      for (const tab of tabs.slice(1)) {
        const top = document.getElementById(tab.id)?.getBoundingClientRect().top ?? Infinity;
        if (top <= line) current = tab.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [id]);

  const jump = (target: string) => {
    if (target === "overview" && !parts.length) window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!service) {
    return (
      <PageIntro label="Services" title="That service" accent="was not found">
        <a className="border-b border-current pb-0.5 font-medium text-accent" href="#services">
          See all our services
        </a>
      </PageIntro>
    );
  }

  const words = service.title.split(" ");
  const split = Math.max(words.length - 2, 1);

  return (
    <>
      <PageIntro
        label={service.name}
        title={words.slice(0, split).join(" ")}
        accent={words.slice(split).join(" ")}
        aside={
          <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-line lg:aspect-auto lg:h-[min(480px,60svh)]">
            <img src={service.image} alt="" className={`h-full w-full object-cover ${service.imageClass ?? ""}`} />
          </div>
        }
      >
        {service.description}
      </PageIntro>

      <div className={`sticky z-10 border-b border-line bg-white safe-x transition-[top] duration-300 motion-reduce:transition-none ${headerHidden ? "top-0" : "top-20"}`}>
        <div className="mx-auto grid max-w-[1520px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6">
          <div className="col-start-2 row-start-1 py-2">
            <Button variant="dark" href="#/contact">
              Get in touch
            </Button>
          </div>
          <ChipNav items={tabs} active={active} onSelect={jump} className="col-start-1 row-start-1 -mx-4 min-w-0" />
        </div>
      </div>

      {parts.length > 0 && (
        <Section id="overview" className="scroll-mt-32">
          <div className="reveal grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <SectionHeading label="Overview">
                What this service <em className="text-accent">covers</em>
              </SectionHeading>
              <p className="mt-5 text-lg leading-[1.5] text-muted">{service.description}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {parts.map((part) => (
                <li key={part.name}>
                  <a
                    href={`#${slug(part.name)}`}
                    onClick={(event) => {
                      event.preventDefault();
                      jump(slug(part.name));
                    }}
                    className="block h-full rounded-card border border-line bg-paper p-5 transition-colors hover:border-accent"
                  >
                    <span className="block font-medium">{part.name}</span>
                    <span className="mt-1 block text-[15px] leading-6 text-muted">{part.headline}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {service.highlights && (
        <Section bg="bg-ink" className="reveal">
          <HighlightTabs highlights={service.highlights} />
        </Section>
      )}

      {parts.length > 0 ? (
        parts.map((part, index) => (
          <Section key={part.name} id={slug(part.name)} bg={index % 2 === 1 ? "bg-white" : "bg-paper"} className="scroll-mt-32">
            <div className={`reveal grid gap-10 lg:gap-16 ${index % 2 === 0 ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"}`}>
              <div className={index % 2 === 0 ? "" : "lg:order-2"}>
                {part.image && <img src={part.image} alt="" className="mb-6 h-24 w-auto" />}
                <SectionHeading label={part.name}>
                  <Accented text={part.headline} accent={part.accent} />
                </SectionHeading>
                <p className="mt-5 text-lg leading-[1.5] text-muted">{part.text}</p>
              </div>
              <div className={index % 2 === 0 ? "" : "lg:order-1"}>
                <p className="text-sm font-medium">{part.lead}</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {part.items.map((item) => (
                    <li key={item}>
                      <Card variant={index % 2 === 1 ? "paper" : "outline"} className="flex h-full gap-3 p-5">
                        <Dot />
                        <span className="font-medium leading-6">{item}</span>
                      </Card>
                    </li>
                  ))}
                </ul>
                {part.closing && <p className="mt-6 border-l-2 border-accent pl-4 text-[17px] leading-7">{part.closing}</p>}
              </div>
            </div>
          </Section>
        ))
      ) : (
        <Section id="included" className="scroll-mt-32">
          <SectionHeading label="What’s included">
            What you <em className="text-accent">get</em>
          </SectionHeading>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.items.map((item) => (
              <Card className="reveal p-5" key={item}>
                <p className="font-medium">{item}</p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      <ExploreMore current={service.id} services={services} />
    </>
  );
}

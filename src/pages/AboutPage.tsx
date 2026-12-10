import { useEffect, useState } from "react";
import ContourBackground from "../ContourBackground.jsx";
import Button from "../components/Button";
import Card from "../components/Card";
import StatCards from "../components/StatCards";
import OfficeCards from "../components/OfficeCards";
import PersonCard from "../components/PersonCard";
import SectionLabel from "../components/SectionLabel";
import SectionHeading from "../components/SectionHeading";
import ChipNav from "../components/ChipNav";

// SAMPLE content until the client supplies the real text. The story uses only facts already on the site.
// No names, quotes or milestones are invented: placeholders say so.
// Photos: the hero uses /about/hero.jpg. Add "image: '/about/leader-1.jpg'" (and 2, 3) to a leader when the file exists.
const parts = [
  ["story", "Story"],
  ["vision", "Vision & Mission"],
  ["values", "Values & Differentiators"],
  ["journey", "Journey"],
  ["management", "Management"],
  ["team", "Team"],
  ["branches", "Branches"],
] as const;

// [photo, tile size, crop] for each tile, by column.
const collage: [string, string, string][][] = [
  [
    ["/pillars/advisory.jpg", "h-[250px]", ""],
    ["/pillars/it.jpg", "h-[330px]", "scale-125 origin-top-left"],
  ],
  [
    ["/pillars/hr.jpg", "h-[330px]", "object-[50%_30%]"],
    ["/pillars/advisory.jpg", "h-[250px]", "scale-150 origin-bottom-left"],
  ],
];

const story = [
  [
    "Who we are",
    "NI Consulting Services Private Limited is a multi-disciplinary company. Since 2013, one team has kept our clients' numbers accurate, their reports timely and their people systems compliant.",
  ],
  [
    "What we do",
    "We advise startups, run finance and people operations for growing companies, support big business decisions, handle tax, automate routine reporting, and run a Global Capability Centre that serves finance and accounting clients in Australia and New Zealand.",
  ],
  [
    "How we work",
    "More than 50 professionals in Chennai, Bengaluru, Kochi, Hubballi and Delhi work as one accountable team, with strong regulatory grounding and a practical, business-first approach.",
  ],
];

const values = [
  ["Accuracy", "Numbers that are right, checked and ready when you need them."],
  ["Accountability", "One team that owns the outcome from start to finish."],
  ["Clarity", "Plain reports and plain advice, without jargon."],
  ["Integrity", "Honest guidance, including when it is not what you hoped to hear."],
  ["Responsiveness", "Clear answers and timely action when you need them."],
];

const differentiators = [
  ["One accountable team.", "Across accounting, compliance, people and technology."],
  ["Regulatory grounding.", "Strong knowledge of Indian and foreign requirements."],
  ["Business-first.", "A practical approach built around your goals."],
  ["Less manual work.", "Technology that removes routine effort."],
  ["Five branches.", "Chennai, Bengaluru, Kochi, Hubballi and Delhi."],
];

const leaders = [
  { name: "Name to be added", role: "Role to be added", bio: "A short profile with qualifications and experience will be added here.", image: undefined },
  { name: "Name to be added", role: "Role to be added", bio: "A short profile with qualifications and experience will be added here.", image: undefined },
  { name: "Name to be added", role: "Role to be added", bio: "A short profile with qualifications and experience will be added here.", image: undefined },
];

const team = [
  ["Our team", "More than 50 professionals across five cities in finance, compliance, people operations and technology."],
  ["Network partners", "Specialists we work with for legal, valuation and other expertise beyond our core team."],
  ["Advisors", "Experienced advisors who guide how we serve clients and grow the firm."],
];

function Block({ id, label, title, children, stacked }: { id: string; label: string; title: React.ReactNode; children: React.ReactNode; stacked?: boolean }) {
  return (
    <section id={`about-${id}`} className="reveal scroll-mt-40 py-14 sm:py-16">
      <div className={`grid gap-6 ${stacked ? "" : "lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14"}`}>
        <SectionHeading label={label}>{title}</SectionHeading>
        <div>{children}</div>
      </div>
    </section>
  );
}

function CollageColumns() {
  return (
    <>
      {collage.map((column, index) => (
        <div key={index} className="overflow-hidden">
          <div className={index === 0 ? "collage-track collage-up" : "collage-track collage-down"}>
            {[0, 1, 2].map((copy) => (
              <div key={copy} className="flex flex-col gap-4 pb-4">
                {column.map(([src, tile, crop]) => (
                  <div key={src + crop} className={`shrink-0 overflow-hidden rounded-card ${tile}`}>
                    <img src={src} alt="" className={`h-full w-full object-cover ${crop}`} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

const Placeholder = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-card border border-dashed border-line bg-paper p-4 text-muted sm:p-6">{children}</div>
);

export default function AboutPage({ headerHidden = false }: { headerHidden?: boolean }) {
  // Scrollspy: the chip for the section nearest the top of the viewport is highlighted.
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = parts.map(([id]) => document.getElementById(`about-${id}`)).filter((e): e is HTMLElement => !!e);
    const onScroll = () => {
      const line = 170; // just under the header and the sticky chip bar
      let current: string | null = null;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id.replace("about-", "");
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const jump = (id: string) =>
    document.getElementById(`about-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      {/* Hero: dark, like the home page, with the header see-through above it. Text on the left, a photo collage on the right. */}
      <section className="hero relative isolate -mt-20 overflow-hidden safe-x pb-0 pt-36 text-white sm:pt-[152px] lg:pb-[134px] lg:pt-[210px]">
        <ContourBackground />
        <div className="relative mx-auto w-full max-w-[1520px]">
          <div className="reveal mx-auto max-w-[820px] text-center lg:mx-0 lg:max-w-[50%] lg:text-left">
            <p className="eyebrow text-accent-light">About us</p>
            <h1 className="mt-[18px] text-[42px] leading-[1.04] tracking-[-0.02em] sm:text-[52px] sm:leading-[54px]">
              <span className="block">A company built on</span>{" "}
              <em className="block text-accent-light">one point of accountability</em>
            </h1>
            <p className="mx-auto mt-6 max-w-[620px] text-lg leading-[1.4] tracking-[-0.36px] text-muted-dark sm:text-lead lg:mx-0">
              Since 2013, we have helped businesses keep their numbers accurate, their reports timely
              and their people systems compliant.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
              <Button href="#/contact">Get in touch</Button>
              <Button variant="dark" href="#services">
                Explore our services
              </Button>
            </div>
          </div>

          {/* Collage: two columns of rounded tiles that scroll for ever, the left one up and the right one down.
              They start at the header's bottom line (80 px) and fade out at the top and bottom edges (.collage-fade). They stop with "reduce motion".
              Photos are stock and reused with different crops; replace them with real team photos. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[130px] -bottom-[134px] right-0 z-0 collage-fade hidden w-[44%] max-w-[600px] grid-cols-2 gap-4 overflow-hidden lg:grid"
          >
            <CollageColumns />
          </div>

          {/* Phones and tablets: the same scrolling collage, under the text, fading at its top and bottom. */}
          <div aria-hidden="true" className="pointer-events-none collage-fade mt-12 grid h-[380px] grid-cols-2 gap-4 overflow-hidden sm:h-[460px] lg:hidden">
            <CollageColumns />
          </div>
        </div>
      </section>

      {/* Statement and figures on a dark band that continues the hero.
          The empty "map slot" is reserved for a map graphic to be added later. */}
      <section className="relative bg-ink safe-x pb-16 pt-12 text-white sm:pb-20">
        <div className="mx-auto max-w-[1520px]">
          <div className="relative flex min-h-[260px] items-center justify-center sm:min-h-[340px]">
            <div data-slot="map" className="absolute inset-0" />
            <p className="reveal relative max-w-[900px] text-center text-[28px] leading-[1.25] tracking-[-0.5px] sm:text-[40px] sm:leading-[48px]">
              Since 2013, one team has kept our clients’{" "}
              <em className="text-accent-light">numbers accurate</em>, their reports timely and their
              people systems compliant.
            </p>
          </div>
          <StatCards />
        </div>
      </section>

      <div className="safe-x">
        <div className="mx-auto max-w-[1520px]">
          <ChipNav
            items={parts.map(([id, name]) => ({ id, label: name }))}
            active={active}
            onSelect={jump}
            className={`sticky z-10 -mx-5 mt-4 transition-[top] duration-300 motion-reduce:transition-none ${headerHidden ? "top-0" : "top-20"} bg-white px-5 py-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0`}
          />

          {/* Story: one large centred statement, then three short columns centred on the page. Column text is left aligned. */}
          <section id="about-story" className="reveal scroll-mt-40 py-12 sm:py-20">
            <div className="mx-auto max-w-[980px]">
              <div className="text-left md:text-center">
                <SectionLabel>Our story</SectionLabel>
                <p className="mt-4 max-w-[900px] md:text-balance md:mx-auto text-[26px] leading-[1.22] tracking-[-0.4px] sm:mt-5 sm:text-[40px] sm:leading-[48px] lg:text-[48px] lg:leading-[56px]">
                  One accountable team for finance, compliance and people.{" "}
                  <em className="text-accent">Numbers you can rely on, since 2013.</em>
                </p>
              </div>
              <div className="mt-10 grid gap-7 sm:mt-16 md:grid-cols-3 md:gap-10">
                {story.map(([heading, text]) => (
                  <div key={heading} className="border-t border-line pt-4 text-left md:pt-5">
                    <h3 className="text-lg">{heading}</h3>
                    <p className="mt-2 text-[15px] leading-[26px] text-muted md:mt-3 md:text-base md:leading-7">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Block id="vision" label="Vision & Mission" title={<>Where we are <em className="text-accent">headed</em></>} stacked>
            {/* Two white cards, each with an illustration (public/about/vision.png, mission.png), on the dark hero-style backdrop with moving contour lines. */}
            <div className="hero relative isolate overflow-hidden rounded-card p-3 sm:p-4 lg:p-5">
              <ContourBackground />
              <div className="relative grid auto-rows-fr gap-4 sm:grid-cols-2">
                <Card className="flex flex-col items-center p-6 text-center sm:p-10">
                  <img src="/about/vision.png" alt="" className="mx-auto size-12 object-contain" />
                  <h3 className="mt-4 text-[22px] sm:mt-6 sm:text-2xl">Vision</h3>
                  <p className="mt-2 max-w-[420px] text-base leading-[26px] text-muted sm:mt-3 sm:text-lg sm:leading-7">
                    To be the finance, compliance and people partner that growing businesses trust first.
                  </p>
                </Card>
                <Card className="flex flex-col items-center p-6 text-center sm:p-10">
                  <img src="/about/mission.png" alt="" className="mx-auto size-12 object-contain" />
                  <h3 className="mt-4 text-[22px] sm:mt-6 sm:text-2xl">Mission</h3>
                  <p className="mt-2 max-w-[420px] text-base leading-[26px] text-muted sm:mt-3 sm:text-lg sm:leading-7">
                    To take on the recurring work of finance and compliance, so leadership can focus on running the business.
                  </p>
                </Card>
              </div>
            </div>
          </Block>

          {/* Two panels side by side: our values on dark, what sets us apart on light. Numbered rows with a rule between them. */}
          <Block id="values" label="Values & Differentiators" title={<>How we work, and what <em className="text-accent">sets us apart</em></>} stacked>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-card bg-ink p-5 text-white sm:p-10 lg:p-12">
                <p className="text-sm text-muted-dark">Our values</p>
                <h3 className="mt-2 text-[24px] leading-8 tracking-[-0.3px] sm:mt-3 sm:text-[32px] sm:leading-10 sm:tracking-[-0.4px]">What we hold ourselves to</h3>
                <ol className="mt-6 border-t border-white/15 sm:mt-10">
                  {values.map(([name, text], index) => (
                    <li key={name} className="flex gap-4 border-b border-white/15 py-4 sm:gap-8 sm:py-5">
                      <span aria-hidden="true" className="w-5 shrink-0 text-sm sm:w-6 text-muted-dark">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="leading-6">
                        <span className="font-medium">{name}.</span> <span className="text-muted-dark">{text}</span>
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-card bg-tint p-5 sm:p-10 lg:p-12">
                <p className="text-sm text-muted">What sets us apart</p>
                <h3 className="mt-2 text-[24px] leading-8 tracking-[-0.3px] sm:mt-3 sm:text-[32px] sm:leading-10 sm:tracking-[-0.4px]">Why clients choose one team</h3>
                <ol className="mt-6 border-t border-line sm:mt-10">
                  {differentiators.map(([lead, text], index) => (
                    <li key={lead} className="flex gap-4 border-b border-line py-4 sm:gap-8 sm:py-5">
                      <span aria-hidden="true" className="w-5 shrink-0 text-sm sm:w-6 text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="leading-6">
                        <span className="font-medium">{lead}</span> <span className="text-muted">{text}</span>
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Block>

          <Block id="journey" label="Journey" title={<><em className="text-accent">Milestones</em> along the way</>} stacked>
            {/* Phones: a vertical timeline (line and dots). From tablet width up: three cards in a row. */}
            <ol className="ml-2 mt-4 space-y-6 border-l border-line pl-7 sm:ml-0 sm:grid sm:grid-cols-3 sm:space-y-0 sm:border-l-0 sm:pl-0">
              {[
                { year: "2013", text: "NICS is established.", done: true },
                { year: "Next", text: "Milestone to be added.", done: false },
                { year: "Then", text: "Milestone to be added.", done: false },
              ].map((item, index) => (
                <li key={index} className="relative sm:text-center">
                  {/* Phones: dot on the left line. From tablet width up: dot on a line running through the row. */}
                  <span aria-hidden="true" className={`absolute -left-[35px] top-3 size-[13px] rounded-full border-2 border-white ring-1 sm:hidden ${item.done ? "bg-accent ring-accent" : "bg-line ring-line"}`} />
                  <div aria-hidden="true" className="mb-6 hidden items-center sm:flex">
                    <span className={`h-px flex-1 ${index === 0 ? "bg-transparent" : "bg-line"}`} />
                    <span className={`size-3.5 rounded-full ${item.done ? "bg-accent" : "bg-line"}`} />
                    <span className={`h-px flex-1 ${index === 2 ? "bg-transparent" : "bg-line"}`} />
                  </div>
                  <p className={`text-[34px] leading-none sm:text-[40px] ${item.done ? "text-blue" : "text-muted/60"}`}>{item.year}</p>
                  <p className={`mt-2 sm:mx-auto sm:mt-3 sm:max-w-[260px] ${item.done ? "text-ink" : "text-muted"}`}>{item.text}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="management" label="Management" title={<>The people who <em className="text-accent">lead</em> the firm</>} stacked>
            <div className="flex flex-wrap gap-6">
              {leaders.map((person, index) => (
                <PersonCard key={index} {...person} />
              ))}
            </div>
          </Block>

          <Block id="team" label="Team" title={<>Our <em className="text-accent">team</em>, partners and advisors</>} stacked>
            <div className="grid gap-4 sm:grid-cols-3">
              {team.map(([name, text]) => (
                <Card key={name} className="p-6">
                  <h3 className="text-xl">{name}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted">{text}</p>
                </Card>
              ))}
            </div>
          </Block>
          <Block id="branches" label="Branches" title={<>Where to <em className="text-accent">find us</em></>} stacked>
            <OfficeCards />
          </Block>
        </div>
      </div>

      {/* Closing band: the same full-width band as the footer banner. */}
      <section className="contact-banner mt-16 bg-ink px-8 py-20 text-white lg:pr-14">
        <div className="reveal mx-auto flex w-full max-w-[1520px] flex-col items-start gap-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <h2 className="contact-heading w-full max-w-[577px] shrink-0 text-h2-sm leading-[1.15] tracking-[-0.64px] sm:text-h2 sm:leading-[46px]">
            <span>Work with us, or</span> <em className="text-accent-light">join us.</em>
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button href="#/contact">Get in touch</Button>
            <Button variant="dark" href="#/career">
              See careers
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

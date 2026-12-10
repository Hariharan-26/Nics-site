import { useEffect, useRef, useState } from "react";
import Button from "../components/Button";
import Card from "../components/Card";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { roles } from "../roles";
import { services } from "../services";
import PageIntro from "./PageIntro";

// SAMPLE content until the client supplies the real text and openings (roles.ts holds the sample roles).
const reasons = [
  ["Learn on real work", "Work across accounting, compliance, people and technology from your first month."],
  ["Work as one team", "Five branches, one team, and clear ownership of what you deliver."],
  ["Grow with the firm", "Take on more responsibility as the firm and its clients grow."],
];

const toRoles = () => document.getElementById("roles")?.scrollIntoView({ behavior: "smooth", block: "start" });

// Structure: intro with a button to the roles, why work here, the teams, the branches, then every open role.
const teams = [...new Set(roles.map((role) => role.team))];
const control =
  "h-12 w-full rounded-lg border border-line bg-white px-4 text-ink placeholder:text-muted/70 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent";

export default function CareerPage() {
  // Search words match the title, team and summary. Location is not a filter: the roles are based in Chennai.
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close the drop-down on a click outside it or on Escape.
  useEffect(() => {
    if (!filterOpen) return;
    const onDown = (event: MouseEvent | TouchEvent) => {
      if (!filterRef.current?.contains(event.target as Node)) setFilterOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setFilterOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [filterOpen]);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = roles.filter((role) => {
    const text = `${role.title} ${role.team} ${role.summary}`.toLowerCase();
    return (!team || role.team === team) && words.every((word) => text.includes(word));
  });

  return (
    <>
      <PageIntro
        label="Career"
        title="Build your career with"
        accent="an accountable team"
        aside={
          <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-line lg:aspect-auto lg:h-[min(480px,60svh)]">
            <img src="/pillars/hr.jpg" alt="" className="h-full w-full object-cover" />
          </div>
        }
        actions={
          <Button variant="dark" href="#roles" onClick={toRoles}>
            Explore open roles
          </Button>
        }
      >
        We are always glad to hear from capable people who care about getting the numbers right.
      </PageIntro>

      <Section>
        <SectionHeading>
          Why work <em className="text-accent">with us</em>
        </SectionHeading>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {reasons.map(([name, text]) => (
            <Card key={name} className="reveal p-6">
              <h3 className="text-xl">{name}</h3>
              <p className="mt-2 text-[15px] leading-6 text-muted">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section bg="bg-paper">
        <SectionHeading>
          Find <em className="text-accent">your team</em>
        </SectionHeading>
        <p className="mt-4 max-w-[640px] text-lg leading-[1.5] text-muted">
          NICS works in six service areas. Read about the work each team does before you apply.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="reveal">
              <a
                href={`#/service/${service.id}`}
                className="group block h-full overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-accent"
              >
                <span className="relative block h-40 overflow-hidden bg-line">
                  <img
                    src={service.image}
                    alt=""
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none ${service.imageClass ?? ""}`}
                  />
                </span>
                <span className="block p-5">
                  <span className="block text-xl">{service.name}</span>
                  <span className="mt-1 block text-[15px] leading-6 text-muted">{service.summary}</span>
                  <span className="mt-4 inline-block border-b border-transparent pb-0.5 text-sm font-medium text-accent transition-colors group-hover:border-current group-focus-visible:border-current motion-reduce:transition-none">Learn more</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="roles" bg="bg-white" className="scroll-mt-20">
        <SectionHeading label="Open roles">
          Current <em className="text-accent">openings</em>
        </SectionHeading>
        <div className="mt-8 flex max-w-[640px] gap-3">
          <input
            id="role-search"
            type="search"
            aria-label="Search roles"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search roles, for example: tax, payroll, analyst"
            className={control}
          />
          <div ref={filterRef} className="relative shrink-0">
            <button
              type="button"
              aria-expanded={filterOpen}
              aria-controls="role-filter"
              onClick={() => setFilterOpen((open) => !open)}
              className={`flex h-12 cursor-pointer items-center gap-2 rounded-lg border px-5 font-medium transition-colors ${team ? "border-accent text-accent" : "border-line text-ink hover:border-accent"} bg-white`}
            >
              Filter{team && " (1)"}
              <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform motion-reduce:transition-none ${filterOpen ? "rotate-180" : ""}`}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {filterOpen && (
              <div id="role-filter" role="group" aria-label="Filter by team" className="absolute right-0 top-full z-20 mt-2 w-64 max-w-[calc(100vw-40px)] overflow-hidden rounded-card border border-line bg-white p-1.5 shadow-[0_12px_32px_rgba(3,19,56,0.12)]">
                {["", ...teams].map((name) => (
                  <button
                    key={name || "all"}
                    type="button"
                    aria-pressed={team === name}
                    onClick={() => {
                      setTeam(name);
                      setFilterOpen(false);
                    }}
                    className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 text-left text-[15px] transition-colors hover:bg-tint hover:text-accent focus-visible:bg-tint focus-visible:outline-none ${team === name ? "bg-tint font-medium text-accent" : "text-ink"}`}
                  >
                    {name || "All teams"}
                    {team === name && (
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12l5 5 9-10" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <p role="status" aria-live="polite" className="mt-6 text-muted">
          {shown.length === roles.length ? `${roles.length} roles. Select one to read the details and apply.` : `${shown.length} of ${roles.length} roles match.`}
        </p>
        <ul className="mt-8 space-y-3">
          {shown.map((role) => (
            <li key={role.id} className="reveal is-visible">
              <a
                href={`#/career/${role.id}`}
                className="group flex flex-col gap-3 rounded-card border border-line bg-white p-5 transition-colors hover:border-accent sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <span>
                  <span className="block text-xl leading-tight">{role.title}</span>
                  <span className="mt-2 block text-[15px] text-muted">
                    {role.team} · {role.location} · {role.type} · {role.experience}
                  </span>
                </span>
                <span className="shrink-0 border-b border-current pb-0.5 text-sm font-medium text-accent group-hover:text-ink">View role</span>
              </a>
            </li>
          ))}
        </ul>
        {shown.length === 0 && (
          <div className="mt-8 rounded-card border border-line bg-white p-6 sm:p-8">
            <p className="text-lg text-muted">No roles match your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTeam("");
              }}
              className="mt-4 cursor-pointer border-b border-current pb-0.5 font-medium text-accent"
            >
              Clear search and filters
            </button>
          </div>
        )}

        <div className="mt-10 rounded-card border border-dashed border-line bg-white p-6 sm:p-8">
          <p className="max-w-[560px] text-lg leading-7 text-muted">
            Do not see a role that fits? Send us your profile and tell us which team you would like to join, and we will be in touch when a
            suitable role opens.
          </p>
          <div className="mt-6">
            <Button variant="dark" href="mailto:hello@nics.co.in">
              Send your profile
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

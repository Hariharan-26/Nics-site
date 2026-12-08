import { useEffect, useState } from "react";
import ContourBackground from "./ContourBackground.jsx";
import Pillars from "./Pillars";

type Service = {
  id: string;
  name: string;
  summary: string;
  title: string;
  description: string;
  capabilities: [string, string][];
  included: [string, string][];
};

const services: Service[] = [
  {
    id: "bookkeeping",
    name: "Bookkeeping & Backend Accounting",
    summary: "Books with pinpoint accuracy",
    title: "The complete books backend, managed daily",
    description:
      "From day-to-day entries to month-end closure, a structured accounting team keeps your books accurate and real-time — location-wise and consolidated across every outlet.",
    capabilities: [
      ["Ledger management", "Location-wise & consolidated books"],
      ["Financial statements", "Periodic location-wise & group MIS"],
      ["Reconciliations", "Bank, vendor & inter-branch"],
      ["Payroll backend", "Statutory-ready, reviewer-clean"],
    ],
    included: [
      [
        "Books of Accounts & Ledger Management",
        "Location-wise and consolidated bookkeeping across all outlets.",
      ],
      ["Accounts Payable", "Vendor invoice processing, payment tracking and ageing."],
      ["Accounts Receivable", "Tracking of receivables, collections and outstanding follow-ups."],
      [
        "Bank & Multi-Location Reconciliations",
        "Bank, vendor and inter-branch reconciliations across every outlet.",
      ],
      [
        "Payroll Accounting Support",
        "Backend processing and accounting of payroll for your compliance partner’s review.",
      ],
      [
        "Financial Statements & MIS",
        "Periodic location-wise and consolidated financial statements and reports.",
      ],
    ],
  },
  {
    id: "reporting",
    name: "MIS Reporting Capabilities",
    summary: "Decision-ready reporting, built into the process",
    title: "Reporting that turns numbers into decisions",
    description:
      "Clear, dependable management information gives leadership a current view of performance, cash flow and operational movement across every location.",
    capabilities: [
      ["Monthly MIS", "Consistent and decision-ready"],
      ["Cash-flow visibility", "Actuals, outlook and variance"],
      ["Outlet reporting", "Location-wise performance"],
      ["Leadership dashboards", "Focused on useful measures"],
    ],
    included: [
      ["Management Reporting", "Structured monthly reporting packs for leadership teams."],
      ["Budget vs Actuals", "Variance analysis with clear operational context."],
      ["Cash-Flow Reports", "Practical visibility into inflows, outflows and runway."],
      ["Outlet Performance", "Comparable reporting across branches and business units."],
    ],
  },
  {
    id: "people",
    name: "Human Resources",
    summary: "End-to-end management",
    title: "People operations, handled end to end",
    description:
      "A dependable HR operations layer supports your team from onboarding through payroll coordination, documentation and ongoing compliance.",
    capabilities: [
      ["Employee lifecycle", "Onboarding to exit"],
      ["Payroll coordination", "Accurate inputs and review"],
      ["HR documentation", "Current and organised"],
      ["Compliance support", "Practical, timely guidance"],
    ],
    included: [
      ["Onboarding Support", "Offer documentation, employee records and induction workflows."],
      ["Payroll Inputs", "Attendance, leave and monthly change coordination."],
      ["Policy Administration", "Practical policies maintained for your organisation."],
      ["Employee Records", "Structured, accessible and compliant documentation."],
    ],
  },
  {
    id: "automation",
    name: "Automations",
    summary: "Future ready, Tech-enabled",
    title: "Smarter workflows with fewer manual handoffs",
    description:
      "We identify repetitive finance and people processes, then build practical automations that improve speed, consistency and visibility.",
    capabilities: [
      ["Workflow mapping", "Find the highest-value changes"],
      ["Data connections", "Reduce repeated entry"],
      ["Approvals", "Clear and auditable"],
      ["Live visibility", "The right data, on time"],
    ],
    included: [
      ["Process Review", "A practical review of current systems and manual work."],
      ["Workflow Automation", "Connected approvals, reminders and routine actions."],
      ["Reporting Automation", "Reliable recurring reports with fewer manual steps."],
      ["System Integration", "Better movement of information between your core tools."],
    ],
  },
  {
    id: "audit",
    name: "Auditing service",
    summary: "Innovative audit with Tech assist",
    title: "Audit readiness built into everyday work",
    description:
      "Technology-assisted review and disciplined records keep issues visible, evidence organised and your team ready for external scrutiny.",
    capabilities: [
      ["Internal review", "Continuous, not last-minute"],
      ["Evidence readiness", "Reviewer-clean records"],
      ["Control testing", "Focused and documented"],
      ["Action tracking", "Issues through closure"],
    ],
    included: [
      ["Internal Audit", "Risk-led reviews designed around your operating reality."],
      ["Control Reviews", "Testing key finance and operational controls."],
      ["Audit Preparation", "Schedules, evidence and reconciliations prepared in advance."],
      ["Remediation Support", "Clear ownership and tracking for agreed actions."],
    ],
  },
];

// Below 1024px the services stay fixed on screen and change as the page scrolls.
// Shorter screens scroll normally. Keep in step with the media query in index.css.
const PINNED =
  "(max-width: 1023px) and (min-height: 520px), (min-width: 640px) and (max-width: 1023px) and (min-height: 480px)";

function scrollToServiceStep(id: string) {
  const track = document.getElementById("service-track")!;
  const step = (track.offsetHeight - window.innerHeight) / services.length;
  const index = services.findIndex((service) => service.id === id);
  const top = window.scrollY + track.getBoundingClientRect().top + (index + 0.5) * step;
  window.scrollTo({ top, behavior: "smooth" });
}

function Cta({
  children,
  dark = false,
  href = "#contact",
}: {
  children: React.ReactNode;
  dark?: boolean;
  href?: string;
}) {
  return (
    <a className={`cta ${dark ? "cta-dark" : "cta-light"}`} href={href}>
      <span>{children}</span>
    </a>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" aria-label="NICS home" className="block">
      <img
        src={dark ? "/assets/1414b.png" : "/assets/4439e.png"}
        alt="NICS — NI Consultancy Service"
        className={dark ? "h-auto w-[190px]" : "h-[36px] w-[172px] object-cover object-left"}
      />
    </a>
  );
}

function Dashboard() {
  const bars = [58, 72, 68, 83, 77, 91, 86, 100, 95, 108, 104, 120];

  return (
    <div className="reveal relative mx-auto mt-14 max-w-[1232px] overflow-hidden rounded-xl px-4 pb-5 pt-10 sm:px-10 sm:pt-14 lg:px-20">
      <img src="/assets/1ceca.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative mx-auto max-w-[1024px] rounded-lg bg-white p-5 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-medium text-[#031338]">Management report · All outlets</p>
          <span className="rounded-full bg-[#e3f2f4] px-3 py-1 text-xs text-[#067282]">
            Sample data
          </span>
        </div>
        <div className="mt-6 grid grid-cols-3 border-y border-[#e1e6f2] py-4">
          {[
            ["Revenue", "₹54.2 L"],
            ["Expenses", "₹38.4 L"],
            ["Net", "₹15.8 L"],
          ].map(([label, value], index) => (
            <div
              className={`px-1.5 sm:px-6${index < 2 ? "border-r border-[#e1e6f2]" : ""}`}
              key={label}
            >
              <p className="text-xs text-[#4a5568] sm:text-sm">{label}</p>
              <p className="mt-1 whitespace-nowrap text-base text-[#052679] min-[400px]:text-xl sm:text-2xl md:text-3xl">
                {value}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-[0.9fr_1.25fr] sm:gap-8">
          <div>
            <p className="text-xs text-[#4a5568] sm:text-sm">Monthly revenue trend</p>
            <div className="mt-3 flex h-28 items-end gap-1 sm:h-40 sm:gap-1.5">
              {bars.map((height, index) => (
                <span
                  className="flex-1 rounded-t-sm bg-[#284a9d]"
                  style={{ height: `${height / 1.25}px` }}
                  key={index}
                />
              ))}
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="grid grid-cols-4 border-b border-[#e1e6f2] pb-2 text-[9px] text-[#4a5568] sm:text-xs">
              <span>Location</span>
              <span className="text-right">Revenue</span>
              <span className="text-right">Expenses</span>
              <span className="text-right">Status</span>
            </div>
            {[
              ["Outlet A", "20.8", "11.1", "Reconciled"],
              ["Outlet B", "14.8", "9.6", "Reconciled"],
              ["Outlet C", "11.2", "6.9", "In review"],
              ["Outlet D", "9.7", "6.8", "Reconciled"],
            ].map((row) => (
              <div
                className="grid grid-cols-4 border-b border-[#e1e6f2] py-2 text-[9px] text-[#031338] sm:py-3 sm:text-xs"
                key={row[0]}
              >
                <span>{row[0]}</span>
                <span className="text-right">{row[1]}</span>
                <span className="text-right">{row[2]}</span>
                <span className="text-right text-[#067282]">{row[3]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(services[0].id);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const serviceObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveService(visible.target.id.replace("service-", ""));
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: "-20% 0px -45%" },
    );

    document
      .querySelectorAll("[data-service-panel]")
      .forEach((element) => serviceObserver.observe(element));
    return () => {
      revealObserver.disconnect();
      serviceObserver.disconnect();
    };
  }, []);

  // Hide the header while scrolling down, bring it back on any scroll up.
  const [headerHidden, setHeaderHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0);
      if (y < 80) setHeaderHidden(false);
      else if (Math.abs(y - lastY) < 8) return; // ignore tiny jitters
      else setHeaderHidden(y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!window.matchMedia(PINNED).matches) return;
      const track = document.getElementById("service-track")!;
      const rect = track.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      const progress = -rect.top / (track.offsetHeight - window.innerHeight);
      const index = Math.floor(progress * services.length);
      setActiveService(services[Math.min(Math.max(index, 0), services.length - 1)].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Below 1024px the tabs are one sideways row, so keep the highlighted tab in view.
  useEffect(() => {
    const tab = document.querySelector(".service-tab.is-active");
    const row = tab?.closest("aside");
    if (!tab || !row) return;
    row.scrollLeft += tab.getBoundingClientRect().left - row.getBoundingClientRect().left - 20;
  }, [activeService]);

  const jumpToService = (id: string) => {
    if (window.matchMedia(PINNED).matches) return scrollToServiceStep(id);
    setActiveService(id);
    document
      .getElementById(`service-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Phones show one service panel below the tabs, so scroll to the section there.
  const openPillar = (id: string) => {
    if (window.matchMedia(`(min-width: 1024px), ${PINNED}`).matches) return jumpToService(id);
    setActiveService(id);
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  // The desktop panels are hidden on smaller screens, so show the service in the single panel.
  const openFooterService = (event: React.MouseEvent, id: string) => {
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    event.preventDefault();
    if (window.matchMedia(PINNED).matches) return jumpToService(id);
    setActiveService(id);
    document.getElementById("service-detail")?.scrollIntoView({ behavior: "smooth" });
  };

  // Services drop-down in the header (desktop) and in the mobile menu.
  const [servicesOpen, setServicesOpen] = useState(false);

  const openService = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    setServicesOpen(false);
    setMenuOpen(false);
    if (window.matchMedia("(min-width: 1024px)").matches) return jumpToService(id);
    // The mobile menu is in the sticky header, so wait for it to close first.
    if (window.matchMedia(PINNED).matches) return void requestAnimationFrame(() => jumpToService(id));
    setActiveService(id);
    // Wait for the mobile menu to close, as it changes the page height.
    requestAnimationFrame(() =>
      document.getElementById("service-detail")?.scrollIntoView({ behavior: "smooth" }),
    );
  };

  const serviceLinks = services.map((service) => (
    <li key={service.id}>
      <a
        href={`#service-${service.id}`}
        onClick={(event) => openService(event, service.id)}
        className="block rounded-lg px-4 py-3 hover:bg-white/10"
      >
        <span className="block font-medium">{service.name}</span>
        <span className="mt-0.5 block text-sm font-normal text-[#c3cde8]">{service.summary}</span>
      </a>
    </li>
  ));

  return (
    <div id="top" className="min-h-screen bg-white text-[#031338]">
      <header
        onFocus={() => setHeaderHidden(false)}
        className={`sticky top-0 z-50 bg-[#031338] text-white shadow-[0_1px_0_rgba(255,255,255,0.08)] transition-transform duration-300 motion-reduce:transition-none ${headerHidden && !menuOpen ? "-translate-y-full" : ""}`}
      >
        <div className="mx-auto flex max-w-[1520px] items-center justify-between px-5 py-[18px] sm:px-8 lg:px-14">
          <div className="flex items-center gap-14">
            <a
              href="#top"
              aria-label="NICS home"
              className="relative block h-11 w-[180px] shrink-0 overflow-hidden"
            >
              <img
                src="/assets/4439e.png"
                alt="NICS — NI Consultancy Service"
                className="absolute left-0 top-[-11px] h-[91px] w-[180px]"
              />
            </a>
            <nav
              className="hidden items-center gap-9 text-[15px] font-medium lg:flex"
              aria-label="Primary navigation"
            >
              <div
                className="relative"
                onPointerEnter={(event) => event.pointerType === "mouse" && setServicesOpen(true)}
                onPointerLeave={(event) => event.pointerType === "mouse" && setServicesOpen(false)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                }}
                onKeyDown={(event) => {
                  if (event.key !== "Escape") return;
                  setServicesOpen(false);
                  event.currentTarget.querySelector("button")?.focus();
                }}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  className="nav-link flex cursor-pointer items-center gap-1.5"
                  onClick={(event) => {
                    // Hover has already opened it for a mouse; touch and keyboard toggle.
                    const mouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
                    setServicesOpen((open) => mouse || !open);
                  }}
                >
                  Services
                  <Chevron open={servicesOpen} />
                </button>
                {servicesOpen && !headerHidden && (
                  <div id="services-menu" className="absolute -left-4 top-full w-[340px] pt-7">
                    <ul className="rounded-xl border border-white/10 bg-[#031338] p-2 shadow-2xl">
                      {serviceLinks}
                    </ul>
                  </div>
                )}
              </div>
              <a className="nav-link" href="#about">
                Why NICS
              </a>
              <a className="nav-link" href="#about">
                DPDP
              </a>
              <a className="nav-link" href="#about">
                About
              </a>
            </nav>
          </div>
          <div className="hidden sm:ml-auto sm:mr-3 sm:block lg:mr-0">
            <Cta>Get in touch</Cta>
          </div>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 lg:hidden"
          >
            <span className="text-xl">{menuOpen ? "×" : "≡"}</span>
          </button>
        </div>
        {menuOpen && (
          <nav
            className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-white/10 px-5 py-5 sm:px-8 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-4">
              <button
                type="button"
                aria-expanded={servicesOpen}
                className="flex items-center justify-between text-left"
                onClick={() => setServicesOpen((open) => !open)}
              >
                Services
                <Chevron open={servicesOpen} />
              </button>
              {servicesOpen && <ul className="-mx-4">{serviceLinks}</ul>}
              <a href="#about" onClick={() => setMenuOpen(false)}>
                Why NICS
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                DPDP
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="relative isolate overflow-hidden bg-[#031338] px-5 pb-6 pt-16 text-white sm:px-8 sm:pt-[72px] lg:px-14">
          <ContourBackground />
          <div className="mx-auto max-w-[1520px]">
            <div className="reveal max-w-[768px]">
              <h1 className="text-[42px] leading-[1.04] tracking-[-0.02em] sm:text-[52px] sm:leading-[54px]">
                <span className="block">One accountable team for your</span>{" "}
                <em className="block text-[#5cc8d6]">books, reports &amp; people</em>
              </h1>
              <p className="mt-6 max-w-[572px] text-lg leading-[1.4] tracking-[-0.36px] text-[#c3cde8] sm:text-[20px]">
                Since 2013, we have kept numbers accurate, reports timely and people systems
                compliant.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Cta>Get in touch</Cta>
                <Cta dark href="#services">
                  Explore our services
                </Cta>
              </div>
            </div>
            <Dashboard />
          </div>
        </section>

        <Pillars onSelect={openPillar} />

        <section id="about" className="scroll-mt-24 px-5 pb-0 pt-24 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-[1520px]">
            <div className="reveal">
              <p className="eyebrow">About us</p>
              <h2 className="mt-[18px] max-w-[742px] text-[34px] leading-[1.15] tracking-[-0.64px] sm:text-[40px] sm:leading-[52px]">
                <span>A multi-disciplinary company with</span>{" "}
                <em className="text-[#067282]">one point of accountability</em>
              </h2>
              <p className="mt-6 max-w-[610px] text-lg leading-[1.4] text-[#4a5568] sm:text-[20px] sm:tracking-[-0.36px]">
                Business advisory, human resource and tech-enabled accounting &amp; outsourcing,
                with strong regulatory grounding and a practical, business-first approach.
              </p>
            </div>
            <dl className="mt-20 grid grid-cols-2 border-t border-[#e1e6f2] md:grid-cols-4">
              {[
                ["50+", "Professionals"],
                ["4", "Cities across India"],
                ["50+", "Active clients across sectors"],
                ["2013", "Established"],
              ].map(([value, label], index) => (
                <div
                  className="reveal border-b border-[#e1e6f2] py-7 text-center sm:py-8"
                  style={{ transitionDelay: `${index * 80}ms` }}
                  key={label}
                >
                  <dd className="text-4xl leading-none text-[#052679] sm:text-[56px]">{value}</dd>
                  <dt className="mt-2 text-sm text-[#4a5568]">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="services"
          className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28 lg:px-14 lg:py-[120px]"
        >
          <div className="mx-auto max-w-[1520px]">
            <div className="reveal grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14">
              <p className="eyebrow">What we do</p>
              <div>
                <h2 className="text-[34px] leading-[1.15] tracking-[-0.64px] sm:text-[40px] sm:leading-[46px]">
                  <span>Five services</span>,{" "}
                  <em className="text-[#067282]">one accountable team</em>
                </h2>
                <p className="mt-[18px] max-w-[630px] text-lg leading-[1.4] text-[#4a5568] sm:text-[20px] sm:leading-[30px]">
                  Bookkeeping, reporting, people, automation and audit, managed together so nothing
                  falls between vendors.
                </p>
              </div>
            </div>

            <div id="service-track" className="service-track mt-16 lg:mt-20">
            <div
              className={`service-pin flex flex-col lg:grid lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start lg:gap-14 gap-[48px] gap-x-[48px] gap-y-[48px] ${headerHidden ? "" : "header-shown"}`}
            >
              <aside className="-mx-5 overflow-x-auto sm:-mx-8 lg:sticky lg:top-28 lg:mx-0 lg:overflow-visible">
                <div className="service-tabs flex min-w-max border-t border-[#e1e6f2] lg:block lg:min-w-0">
                  {services.map((service) => {
                    const active = activeService === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => jumpToService(service.id)}
                        className={`service-tab ${active ? "is-active" : ""}`}
                        aria-current={active ? "true" : undefined}
                      >
                        <span className="whitespace-nowrap font-normal leading-[22.4px] lg:font-medium lg:leading-[1.4]">
                          {service.name}
                        </span>
                        <span className="mt-1.5 hidden text-sm font-normal text-[#4a5568] lg:block">
                          {service.summary}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div className="hidden lg:block">
                {services.map((service) => (
                  <article
                    id={`service-${service.id}`}
                    data-service-panel
                    className="service-panel reveal scroll-mt-24"
                    key={service.id}
                  >
                    <h3 className="max-w-[620px] text-[30px] leading-9 tracking-[-0.5px]">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-[690px] text-[20px] leading-[30.8px] tracking-[-0.36px] text-[#4a5568]">
                      {service.description}
                    </p>
                    <div className="mt-8 grid grid-cols-2 gap-x-6">
                      {service.capabilities.map(([name, text]) => (
                        <div className="border-t border-[#052679]/25 py-4" key={name}>
                          <p className="font-medium text-[#052679]">{name}</p>
                          <p className="mt-1 text-sm text-[#4a5568]">{text}</p>
                        </div>
                      ))}
                    </div>
                    <p className="eyebrow mt-8">What’s included</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {service.included.map(([name, text]) => (
                        <div className="rounded-xl border border-[#e1e6f2] bg-white p-5" key={name}>
                          <p className="font-medium">{name}</p>
                          <p className="mt-2 text-sm leading-6 text-[#4a5568]">{text}</p>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div
                id="service-detail"
                className="scroll-mt-24 rounded-xl bg-[#f6f8fc] p-6 lg:hidden"
              >
                {services
                  .filter((service) => service.id === activeService)
                  .map((service) => (
                    <div key={service.id}>
                      <h3 className="text-2xl leading-tight">{service.title}</h3>
                      <p className="mt-4 leading-7 text-[#4a5568]">{service.description}</p>
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {service.included.map(([name, text]) => (
                          <div
                            className="rounded-lg border border-[#e1e6f2] bg-white p-4"
                            key={name}
                          >
                            <p className="font-medium">{name}</p>
                            <p className="mt-1 text-sm leading-5 text-[#4a5568]">{text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="scroll-mt-20">
        <div className="contact-banner bg-[#031338] px-8 py-20 text-white lg:pr-14">
          <div className="reveal mx-auto flex w-full max-w-[1520px] flex-col items-start gap-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <h2 className="contact-heading w-full max-w-[577px] shrink-0 text-[34px] leading-[1.15] tracking-[-0.64px] sm:text-[40px] sm:leading-[46px]">
              <span>We manage the numbers so your leadership can</span>{" "}
              <em className="text-[#5cc8d6]">run the business.</em>
            </h2>
            <Cta>Get in touch</Cta>
          </div>
        </div>
        <div className="px-5 pb-12 pt-16 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-[1520px]">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.7fr_0.8fr] lg:gap-12">
              <div>
                <Logo dark />
                <p className="mt-4 max-w-[285px] text-sm leading-[1.3] text-[#4a5568]">
                  Reliable accounting and consulting support, designed around the way your business
                  operates.
                </p>
              </div>
              <div>
                <p className="footer-heading">Services</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {services.map((service) => (
                    <li key={service.id}>
                      <a
                        className="footer-link"
                        href={`#service-${service.id}`}
                        onClick={(event) => openFooterService(event, service.id)}
                      >
                        {service.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="footer-heading">Company</p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <a className="footer-link" href="#about">
                      Why NICS
                    </a>
                  </li>
                  <li>
                    <a className="footer-link" href="#about">
                      DPDP
                    </a>
                  </li>
                  <li>
                    <a className="footer-link" href="#about">
                      About
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="footer-heading">Connect</p>
                <a className="footer-link mt-3 inline-block text-sm" href="mailto:hello@nics.co.in">
                  Contact Us
                </a>
              </div>
            </div>
            <p className="mt-16 text-xs text-[#020d2b]">
              © 2026 NI Consulting Services (P) Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

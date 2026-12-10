import { useEffect, useRef, useState } from "react";
import ContourBackground from "./ContourBackground.jsx";
import ServiceCarousel from "./ServiceCarousel";
import AboutPage from "./pages/AboutPage";
import CareerPage from "./pages/CareerPage";
import RolePage from "./pages/RolePage";
import ContactPage from "./pages/ContactPage";
import PrivacyPage from "./pages/PrivacyPage";
import ServicePage from "./pages/ServicePage";
import { services } from "./services";
import KpoDetails from "./KpoSection";
import HeroProof from "./HeroProof";
import { MegaPanel, MobileMenu } from "./MegaMenu";
import Button from "./components/Button";
import Card from "./components/Card";
import Figures from "./components/Figures";
import SectionLabel from "./components/SectionLabel";
import IconButton from "./components/IconButton";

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

function Logo() {
  return (
    <a href="#top" aria-label="NICS home" className="block">
      <img src="/assets/nics-logo.png" alt="NICS" className="h-10 w-auto" />
    </a>
  );
}

// Pages: "#/about" and "#/career"; anything else is the home page.
type Route = "home" | "about" | "career" | "role" | "contact" | "privacy" | "service";
const routeFromHash = (): Route =>
  location.hash.startsWith("#/about") ? "about" : location.hash.startsWith("#/career/") ? "role" : location.hash.startsWith("#/career") ? "career" : location.hash.startsWith("#/contact") ? "contact" : location.hash.startsWith("#/privacy") ? "privacy" : location.hash.startsWith("#/service/") ? "service" : "home";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(services[0].id);
  const [route, setRoute] = useState<Route>(routeFromHash);
  const home = route === "home";
  // Work to do once the home page is showing (for example scrolling to a service).
  const afterHome = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // A new page starts at the top, or at the section named in the link.
  useEffect(() => {
    const id = location.hash.slice(1);
    requestAnimationFrame(() => {
      if (afterHome.current) {
        afterHome.current();
        afterHome.current = null;
      } else if (home && id && !id.startsWith("/")) document.getElementById(id)?.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  }, [route]);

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
  }, [route]);

  // Hide the header while scrolling down, bring it back on any scroll up.
  const [headerHidden, setHeaderHidden] = useState(false);
  // At the very top the header is see-through, so the hero image runs behind it.
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0);
      setAtTop(y < 10);
      if (y < 80) setHeaderHidden(false);
      else if (Math.abs(y - lastY) < 8) return; // ignore tiny jitters
      else setHeaderHidden(y > lastY);
      lastY = y;
    };
    setAtTop(window.scrollY < 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Below 1024px the tab row stays at the top; highlight the service being read.
  useEffect(() => {
    const onScroll = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) return;
      const aside = document.querySelector("#services aside");
      if (!aside) return;
      const line = aside.getBoundingClientRect().bottom + 120;
      const passed = services.filter(
        (service) => (document.getElementById(`service-m-${service.id}`)?.getBoundingClientRect().top ?? Infinity) <= line,
      );
      setActiveService((passed.at(-1) ?? services[0]).id);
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

  const scrollToService = (id: string) => {
    setActiveService(id);
    const panel = window.matchMedia("(min-width: 1024px)").matches ? "service-" : "service-m-";
    document
      .getElementById(panel + id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // From another page, show the home page first and scroll once it is there.
  const jumpToService = (id: string) => {
    if (home) return scrollToService(id);
    afterHome.current = () => scrollToService(id);
    location.hash = "#services";
  };

  // The header background changes at once with the mobile menu, and fades only on scroll.
  const [menuToggled, setMenuToggled] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    // The menu fills the screen, so the page behind it must not scroll.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onWiden = () => desktop.matches && setMenuOpen(false);
    document.documentElement.style.overflow = "hidden";
    desktop.addEventListener("change", onWiden);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      desktop.removeEventListener("change", onWiden);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setMenuToggled(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Services drop-down in the header (desktop) and in the mobile menu.
  const [servicesOpen, setServicesOpen] = useState(false);

  const openService = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    setServicesOpen(false);
    setMenuOpen(false);
    location.hash = `#/service/${id}`;
  };

  return (
    <div id="top" className="min-h-screen bg-white text-ink">
      <header
        onFocus={() => setHeaderHidden(false)}
        className={`sticky top-0 z-50 text-white shadow-[0_1px_0_rgba(255,255,255,0.15)] duration-300 motion-reduce:transition-none ${menuOpen || menuToggled || servicesOpen ? "transition-[translate]" : "transition-[translate,background-color]"} ${(route === "home" || route === "about") && atTop && !menuOpen && !servicesOpen ? "bg-transparent" : "bg-ink"} ${headerHidden && !menuOpen ? "-translate-y-full" : ""}`}
      >
        <div className="mx-auto flex max-w-[1632px] items-center justify-between safe-x py-[18px]">
          <div className="flex items-center gap-14">
            <a href="#top" aria-label="NICS home" className="block shrink-0">
              <img src="/assets/nics-logo-white.png" alt="NICS" className="h-11 w-auto -translate-y-1" />
            </a>
            <nav
              className="hidden items-center gap-9 text-[15px] font-medium lg:flex"
              aria-label="Primary navigation"
            >
              <a className="nav-link" href="#/about">
                About Us
              </a>
              <div
                className="-my-[29px] py-[29px]"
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
                  <MegaPanel services={services} onSelect={openService} />
                )}
              </div>
              <a className="nav-link" href="#/career">
                Career
              </a>
              <a className="nav-link" href="#/contact">
                Contact
              </a>
            </nav>
          </div>
          <div className="hidden sm:ml-auto sm:mr-3 sm:block lg:mr-0">
            <Button>Get in touch</Button>
          </div>
          <IconButton
            variant="onDark"
            aria-expanded={menuOpen}
            label="Toggle navigation"
            onClick={() => {
              setMenuToggled(true);
              setMenuOpen((value) => !value);
            }}
            className="lg:hidden"
          >
            <span className="text-xl">{menuOpen ? "×" : "≡"}</span>
          </IconButton>
        </div>
        {menuOpen && <MobileMenu services={services} onSelect={openService} onClose={() => setMenuOpen(false)} />}
      </header>

      <main>
        {route === "about" && <AboutPage headerHidden={headerHidden} />}
        {route === "career" && <CareerPage />}
        {route === "role" && <RolePage id={location.hash.slice("#/career/".length)} />}
        {route === "contact" && <ContactPage />}
        {route === "privacy" && <PrivacyPage />}
        {route === "service" && <ServicePage id={location.hash.slice("#/service/".length)} headerHidden={headerHidden} />}
        {home && (
        <>
        <section className="hero relative isolate -mt-20 overflow-hidden safe-x pb-32 pt-36 text-white sm:pt-[152px] lg:pb-[220px]">
          <ContourBackground />
          <div className="mx-auto w-full max-w-[1520px]">
            <div className="reveal max-w-[768px]">
              <h1 className="text-[42px] leading-[1.04] tracking-[-0.02em] sm:text-[52px] sm:leading-[54px]">
                <span className="block">One accountable team for your</span>{" "}
                <em className="block text-accent-light">books, reports &amp; people</em>
              </h1>
              <p className="mt-6 max-w-[572px] text-lg leading-[1.4] tracking-[-0.36px] text-muted-dark sm:text-lead">
                Since 2013, we have kept numbers accurate, reports timely and people systems
                compliant.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button>Get in touch</Button>
                <Button variant="dark" href="#services">
                  Explore our services
                </Button>
              </div>
            </div>
          </div>
        </section>

        <HeroProof />

        <ServiceCarousel onSelect={(id) => (location.hash = `#/service/${id}`)} />

        <section id="about" className="scroll-mt-24 safe-x pb-0 pt-24">
          <div className="mx-auto max-w-[1520px]">
            <div className="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
              <SectionLabel>About us</SectionLabel>
              <h2 className="mt-[18px] max-w-[742px] text-h2-sm leading-[1.15] tracking-[-0.64px] sm:text-h2 sm:leading-[52px]">
                <span>A multi-disciplinary company with</span>{" "}
                <em className="text-accent">one point of accountability</em>
              </h2>
              <p className="mt-6 max-w-[610px] text-lg leading-[1.4] text-muted sm:text-lead sm:tracking-[-0.36px]">
                Advisory, accounting, people and technology support, with strong regulatory
                grounding and a practical, business-first approach.
              </p>
              <a
                href="#/about"
                className="mt-6 inline-block border-b border-current pb-0.5 font-medium text-accent"
              >
                More about us
              </a>
              </div>
              {/* Placeholder photo: replace with a real team photo. */}
              <img
                src="/pillars/advisory.jpg"
                alt="NICS team at work (sample photo)"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-card object-cover"
              />
            </div>
            <Figures className="mt-20" />
          </div>
        </section>

        <section
          id="services"
          className="scroll-mt-20 safe-x py-24 sm:py-28 lg:py-[120px]"
        >
          <div className="mx-auto max-w-[1520px]">
            <div className="reveal grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14">
              <SectionLabel>What we do</SectionLabel>
              <div>
                <h2 className="text-h2-sm leading-[1.15] tracking-[-0.64px] sm:text-h2 sm:leading-[46px]">
                  <span>Six services</span>,{" "}
                  <em className="text-accent">one accountable team</em>
                </h2>
                <p className="mt-[18px] max-w-[630px] text-lg leading-[1.4] text-muted sm:text-lead sm:leading-[30px]">
                  Startup advisory, managed services, consulting, taxation, automation and our Global Capability Centre,
                  handled by one team so nothing falls between vendors.
                </p>
              </div>
            </div>

            <div className="mt-16 flex flex-col gap-[48px] lg:mt-20 lg:grid lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start lg:gap-14">
              <aside
                className={`sticky z-10 -mx-5 overflow-x-auto bg-white transition-[top] duration-300 motion-reduce:transition-none sm:-mx-8 lg:static lg:mx-0 lg:self-stretch lg:overflow-visible lg:bg-transparent ${headerHidden ? "top-0" : "top-20"}`}
              >
                <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:overflow-y-auto">
                <div className="service-tabs flex min-w-max border-t border-line lg:my-auto lg:block lg:w-full lg:min-w-0">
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
                        <span className="mt-1.5 hidden text-sm font-normal text-muted lg:block">
                          {service.summary}
                        </span>
                      </button>
                    );
                  })}
                </div>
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
                    <p className="mt-4 max-w-[690px] text-lead leading-[30.8px] tracking-[-0.36px] text-muted">
                      {service.description}
                    </p>
                    <SectionLabel className="mt-8">What’s included</SectionLabel>
                    {service.id === "gcc" ? (
                      <div className="mt-4">
                        <KpoDetails />
                      </div>
                    ) : (
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        {service.items.map((item) => (
                          <Card className="p-5" key={item}>
                            <p className="font-medium">{item}</p>
                          </Card>
                        ))}
                      </div>
                    )}
                    {service.id === "gcc" && (
                      <a className="mt-8 inline-block border-b border-current pb-0.5 font-medium text-accent" href="#/service/gcc">
                        View the full page
                      </a>
                    )}
                  </article>
                ))}
              </div>

              <div className="space-y-6 lg:hidden">
                {services.map((service) => (
                  <Card
                    id={`service-m-${service.id}`}
                    as="article"
                    variant="paper"
                    className="scroll-mt-36 p-6"
                    key={service.id}
                  >
                    <h3 className="text-2xl leading-tight">{service.title}</h3>
                    <p className="mt-4 leading-7 text-muted">{service.description}</p>
                    {service.id === "gcc" ? (
                      <div className="mt-6">
                        <KpoDetails />
                      </div>
                    ) : (
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {service.items.map((item) => (
                          <div className="rounded-lg border border-line bg-white p-4" key={item}>
                            <p className="font-medium">{item}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        </>
        )}
      </main>

      <footer id="contact" className="scroll-mt-20">
        {route !== "about" && route !== "contact" && route !== "role" && (
        <div className="contact-banner bg-ink px-8 py-20 text-white lg:pr-14">
          <div className="reveal mx-auto flex w-full max-w-[1520px] flex-col items-start gap-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <h2 className="contact-heading w-full max-w-[577px] shrink-0 text-h2-sm leading-[1.15] tracking-[-0.64px] sm:text-h2 sm:leading-[46px]">
              <span>We manage the numbers so your leadership can</span>{" "}
              <em className="text-accent-light">run the business.</em>
            </h2>
            <Button>Get in touch</Button>
          </div>
        </div>
        )}
        <div className="safe-x pb-12 pt-16">
          <div className="mx-auto max-w-[1520px]">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.7fr_0.8fr] lg:gap-12">
              <div>
                <Logo />
                <p className="mt-4 max-w-[285px] text-sm leading-[1.3] text-muted">
                  Advisory, accounting, people and technology support, designed around the way your
                  business operates.
                </p>
              </div>
              <div>
                <p className="footer-heading">Services</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {services.map((service) => (
                    <li key={service.id}>
                      <a
                        className="footer-link"
                        href={`#/service/${service.id}`}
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
                    <a className="footer-link" href="#/about">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a className="footer-link" href="#/career">
                      Career
                    </a>
                  </li>
                  <li>
                    <a className="footer-link" href="#/privacy">
                      Privacy policy
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="footer-heading">Connect</p>
                <a className="footer-link mt-3 inline-block text-sm" href="#/contact">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-line safe-x">
          <div className="mx-auto flex max-w-[1520px] flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-ink-deep">
              © 2026 NI Consulting Services Private Limited. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <ul className="flex flex-wrap gap-x-6 gap-y-1 text-muted">
                {["Chennai", "Bengaluru", "Kochi", "Hubballi", "Delhi"].map((city) => (
                  <li key={city}>{city}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
